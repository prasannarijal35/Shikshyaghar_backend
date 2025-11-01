import { Request, Response, NextFunction } from "express";
import {
  Attendance,
  Subscription,
  TeacherSubject,
  Teacher,
  User,
  Student,
} from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { Op } from "sequelize";

/**
 * Get attendance records for a specific subscription
 * Teachers can view attendance for their students
 * Students can view their own attendance
 */
export const getAttendanceBySubscription = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { subscriptionId } = req.params;
    const { startDate, endDate, status } = req.query;
    const user = (req as any).user as User;

    if (!user) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized",
      });
    }

    // Verify subscription exists
    const subscription = await Subscription.findByPk(subscriptionId, {
      include: [
        {
          model: TeacherSubject,
          as: "teacherSubject",
          include: [
            {
              model: Teacher,
              as: "teacher",
            },
          ],
        },
      ],
    });

    if (!subscription) {
      throw new ApiError({
        status: 404,
        message: "Subscription not found",
      });
    }

    // Load user with teacher/student relation
    const userWithRelations = await User.findByPk(user.id, {
      include: [
        { model: Teacher, as: "teacher" },
        { model: Student, as: "student" },
      ],
    });

    // Check permissions
    const isTeacher =
      userWithRelations?.teacher &&
      subscription.teacherSubject?.teacherId === userWithRelations.teacher.id;
    const isStudent = subscription.studentId === user.id;

    if (!isTeacher && !isStudent) {
      throw new ApiError({
        status: 403,
        message: "You don't have permission to view this attendance",
      });
    }

    // Build query
    const whereClause: any = {
      subscriptionId: parseInt(subscriptionId, 10),
    };

    if (startDate || endDate) {
      whereClause.attendanceDate = {};
      if (startDate) {
        whereClause.attendanceDate[Op.gte] = new Date(startDate as string);
      }
      if (endDate) {
        whereClause.attendanceDate[Op.lte] = new Date(endDate as string);
      }
    }

    if (status) {
      whereClause.status = status;
    }

    const attendances = await Attendance.findAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: "student",
          attributes: ["id", "fullName", "email", "phone"],
        },
        {
          model: User,
          as: "marker",
          attributes: ["id", "fullName", "email"],
        },
      ],
      order: [["attendanceDate", "DESC"]],
    });

    // Calculate statistics
    const total = attendances.length;
    const present = attendances.filter((a) => a.status === "present").length;
    const absent = attendances.filter((a) => a.status === "absent").length;
    const late = attendances.filter((a) => a.status === "late").length;
    const excused = attendances.filter((a) => a.status === "excused").length;
    const attendanceRate = total > 0 ? ((present + late) / total) * 100 : 0;

    new ApiResponse({
      status: 200,
      message: "Attendance records retrieved successfully",
      data: {
        attendances,
        statistics: {
          total,
          present,
          absent,
          late,
          excused,
          attendanceRate: parseFloat(attendanceRate.toFixed(2)),
        },
        subscription: {
          id: subscription.id,
          startDate: subscription.startDate,
          endDate: subscription.endDate,
          status: subscription.status,
        },
      },
    }).send(res);
  } catch (error) {
    next(error);
  }
};
