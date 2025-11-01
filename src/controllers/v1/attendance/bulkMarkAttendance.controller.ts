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
import AttendanceStatus from "@/enums/attendanceStatus";

/**
 * Bulk mark attendance for multiple students on a specific date
 * Only teachers can use this endpoint
 */
export const bulkMarkAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      teacherSubjectId,
      attendanceDate,
      attendances,
    }: {
      teacherSubjectId: number;
      attendanceDate: string;
      attendances: Array<{
        subscriptionId: number;
        status: string;
        remarks?: string;
      }>;
    } = req.body;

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
        message: "Only teachers can mark attendance",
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

    // Validate date format
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(attendanceDate)) {
      throw new ApiError({
        status: 400,
        message: "Invalid date format. Use YYYY-MM-DD",
      });
    }

    const date = new Date(attendanceDate);
    if (isNaN(date.getTime())) {
      throw new ApiError({
        status: 400,
        message: "Invalid date",
      });
    }

    // Process all attendance records
    const results = await Promise.all(
      attendances.map(async (attendanceRecord) => {
        try {
          // Validate subscription exists and is active
          const subscription = await Subscription.findOne({
            where: {
              id: attendanceRecord.subscriptionId,
              teacherSubjectId,
              status: SubscriptionStatus.ACTIVE,
            },
            include: [
              {
                model: User,
                as: "student",
                attributes: ["id"],
              },
            ],
          });

          if (!subscription) {
            return {
              subscriptionId: attendanceRecord.subscriptionId,
              success: false,
              message: "Subscription not found or not active",
            };
          }

          // Check if date is within subscription period
          if (date < subscription.startDate || date > subscription.endDate) {
            return {
              subscriptionId: attendanceRecord.subscriptionId,
              success: false,
              message: "Date is outside subscription period",
            };
          }

          // Upsert attendance
          const [attendance, created] = await Attendance.upsert({
            subscriptionId: attendanceRecord.subscriptionId,
            studentId: subscription.student!.id,
            teacherSubjectId,
            attendanceDate: date,
            status: attendanceRecord.status as AttendanceStatus,
            markedBy: user.id,
            remarks: attendanceRecord.remarks || undefined,
          });

          return {
            subscriptionId: attendanceRecord.subscriptionId,
            success: true,
            message: created ? "Attendance marked" : "Attendance updated",
            attendance,
          };
        } catch (error) {
          return {
            subscriptionId: attendanceRecord.subscriptionId,
            success: false,
            message:
              error instanceof Error ? error.message : "Unknown error occurred",
          };
        }
      })
    );

    const successCount = results.filter((r) => r.success).length;
    const failureCount = results.filter((r) => !r.success).length;

    new ApiResponse({
      status: 200,
      message: `Bulk attendance processed: ${successCount} successful, ${failureCount} failed`,
      data: {
        total: results.length,
        successful: successCount,
        failed: failureCount,
        results,
      },
    }).send(res);
  } catch (error) {
    next(error);
  }
};
