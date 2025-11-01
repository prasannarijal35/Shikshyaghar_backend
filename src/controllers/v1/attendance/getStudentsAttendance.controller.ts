import { Request, Response, NextFunction } from "express";
import {
  Attendance,
  Subscription,
  TeacherSubject,
  Teacher,
  User,
} from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import SubscriptionStatus from "@/enums/subscriptionStatus";

/**
 * Get all students for a teacher's subject with their attendance summary
 * Only teachers can access this
 */
export const getStudentsAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherSubjectId } = req.params;
    const user = (req as any).user as User;

    if (!user) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized",
      });
    }

    // Load user with teacher relation
    const userWithTeacher = await User.findByPk(user.id, {
      include: [{ model: Teacher, as: "teacher" }],
    });

    if (!userWithTeacher?.teacher) {
      throw new ApiError({
        status: 403,
        message: "Only teachers can access this endpoint",
      });
    }

    const teacherId = userWithTeacher.teacher.id;

    // Verify teacher subject belongs to this teacher
    const teacherSubject = await TeacherSubject.findOne({
      where: {
        id: teacherSubjectId,
        teacherId,
      },
    });

    if (!teacherSubject) {
      throw new ApiError({
        status: 404,
        message: "Teacher subject not found or you don't have permission",
      });
    }

    // Get all active subscriptions for this teacher subject
    const subscriptions = await Subscription.findAll({
      where: {
        teacherSubjectId,
        status: SubscriptionStatus.ACTIVE,
      },
      include: [
        {
          model: User,
          as: "student",
          attributes: ["id", "fullName", "email", "phone", "gender"],
        },
      ],
    });

    // Get attendance summary for each student
    const studentsWithAttendance = await Promise.all(
      subscriptions.map(async (subscription) => {
        const attendances = await Attendance.findAll({
          where: {
            subscriptionId: subscription.id,
          },
          order: [["attendanceDate", "DESC"]],
          limit: 10, // Last 10 attendance records
        });

        const total = attendances.length;
        const present = attendances.filter(
          (a) => a.status === "present"
        ).length;
        const absent = attendances.filter((a) => a.status === "absent").length;
        const late = attendances.filter((a) => a.status === "late").length;
        const excused = attendances.filter(
          (a) => a.status === "excused"
        ).length;
        const attendanceRate = total > 0 ? ((present + late) / total) * 100 : 0;

        return {
          subscriptionId: subscription.id,
          student: subscription.student,
          subscriptionPeriod: {
            startDate: subscription.startDate,
            endDate: subscription.endDate,
          },
          attendanceSummary: {
            total,
            present,
            absent,
            late,
            excused,
            attendanceRate: parseFloat(attendanceRate.toFixed(2)),
          },
          recentAttendance: attendances.slice(0, 5), // Last 5 records
        };
      })
    );

    new ApiResponse({
      status: 200,
      message: "Students attendance retrieved successfully",
      data: {
        teacherSubjectId: parseInt(teacherSubjectId, 10),
        totalStudents: studentsWithAttendance.length,
        students: studentsWithAttendance,
      },
    }).send(res);
  } catch (error) {
    next(error);
  }
};
