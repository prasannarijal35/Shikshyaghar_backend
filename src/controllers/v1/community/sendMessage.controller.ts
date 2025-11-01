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

const sendMessageController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherSubjectId, message } = req.body;
    const user = (req as any).user as User;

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
            "You must have an active subscription to send messages in this community",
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

    // Create community message
    const communityMessage = await Community.create({
      teacherSubjectId,
      senderId: user.id,
      message,
    });

    // Fetch the created message with sender details
    const messageWithSender = await Community.findByPk(communityMessage.id, {
      include: [
        {
          model: User,
          as: "sender",
          attributes: ["id", "fullName", "email", "role", "phone", "gender"],
        },
      ],
    });

    new ApiResponse({
      status: 201,
      message: "Message sent successfully",
      data: messageWithSender,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default sendMessageController;
