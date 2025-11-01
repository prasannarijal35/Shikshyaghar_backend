import { Request, Response, NextFunction } from "express";
import {
  Community,
  Subscription,
  TeacherSubject,
  Teacher,
  User,
} from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const getMessagesController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherSubjectId } = req.params;
    const user = (req as any).user as User;
    const { page = 1, limit = 50 } = req.query;

    if (!user) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized",
      });
    }

    // Verify teacherSubject exists
    const teacherSubject = await TeacherSubject.findByPk(teacherSubjectId, {
      include: [
        {
          model: Teacher,
          as: "teacher",
          include: [{ model: User, as: "user" }],
        },
      ],
    });

    if (!teacherSubject) {
      throw new ApiError({
        status: 404,
        message: "Teacher subject not found",
      });
    }

    // Check if user is the teacher of this subject
    const isTeacher = teacherSubject.teacher?.userId === user.id;

    // If not teacher, check if user has active subscription
    if (!isTeacher) {
      const activeSubscription = await Subscription.findOne({
        where: {
          studentId: user.id,
          teacherSubjectId,
          status: SubscriptionStatus.ACTIVE,
        },
      });

      if (!activeSubscription) {
        throw new ApiError({
          status: 403,
          message:
            "You must have an active subscription to view messages in this community",
        });
      }

      // Check if subscription is within date range
      const now = new Date();
      if (
        activeSubscription.startDate > now ||
        activeSubscription.endDate < now
      ) {
        throw new ApiError({
          status: 403,
          message: "Your subscription is not currently active",
        });
      }
    }

    // Calculate pagination
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const offset = (pageNum - 1) * limitNum;

    // Fetch messages with pagination
    const { rows: messages, count: total } = await Community.findAndCountAll({
      where: {
        teacherSubjectId,
      },
      include: [
        {
          model: User,
          as: "sender",
          attributes: ["id", "fullName", "email", "role", "phone", "gender"],
        },
      ],
      order: [["createdAt", "ASC"]],
      limit: limitNum,
      offset,
    });

    new ApiResponse({
      status: 200,
      message: "Messages retrieved successfully",
      data: {
        messages,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getMessagesController;
