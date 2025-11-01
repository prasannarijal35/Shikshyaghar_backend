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
import SubscriptionStatus from "@/enums/subscriptionStatus";
import AttendanceStatus from "@/enums/attendanceStatus";

/**
 * Mark attendance for a student
 * Only teachers can mark attendance for their subscribed students
 */
export const markAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { subscriptionId, status, attendanceDate, remarks } = req.body;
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

    // Verify subscription exists and belongs to this teacher
    const subscription = await Subscription.findByPk(subscriptionId, {
      include: [
        {
          model: TeacherSubject,
          as: "teacherSubject",
          where: { teacherId },
          required: true,
        },
        {
          model: User,
          as: "student",
          attributes: ["id", "fullName", "email"],
        },
      ],
    });

    if (!subscription) {
      throw new ApiError({
        status: 404,
        message:
          "Subscription not found or you don't have permission to mark attendance for this student",
      });
    }

    // Check if subscription is active
    if (subscription.status !== SubscriptionStatus.ACTIVE) {
      throw new ApiError({
        status: 403,
        message: "Cannot mark attendance for inactive subscription",
      });
    }

    // Parse attendance date
    const parsedDate = new Date(attendanceDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Validate attendance date is within subscription period
    const subStartDate = new Date(subscription.startDate);
    const subEndDate = new Date(subscription.endDate);
    subStartDate.setHours(0, 0, 0, 0);
    subEndDate.setHours(23, 59, 59, 999);

    if (parsedDate < subStartDate || parsedDate > subEndDate) {
      throw new ApiError({
        status: 400,
        message: "Attendance date must be within the subscription period",
      });
    }

    // Check if attendance already exists for this date
    const existingAttendance = await Attendance.findOne({
      where: {
        subscriptionId,
        attendanceDate: parsedDate,
      },
    });

    let attendance;

    if (existingAttendance) {
      // Update existing attendance
      existingAttendance.status = status;
      existingAttendance.markedBy = user.id;
      if (remarks !== undefined) {
        existingAttendance.remarks = remarks;
      }
      await existingAttendance.save();
      attendance = existingAttendance;
    } else {
      // Create new attendance record
      attendance = await Attendance.create({
        subscriptionId,
        studentId: subscription.studentId,
        teacherSubjectId: subscription.teacherSubjectId,
        attendanceDate: parsedDate,
        status,
        markedBy: user.id,
        remarks,
      });
    }

    // Fetch with relations
    const attendanceWithDetails = await Attendance.findByPk(attendance.id, {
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
    });

    new ApiResponse({
      status: existingAttendance ? 200 : 201,
      message: existingAttendance
        ? "Attendance updated successfully"
        : "Attendance marked successfully",
      data: attendanceWithDetails,
    }).send(res);
  } catch (error) {
    next(error);
  }
};
