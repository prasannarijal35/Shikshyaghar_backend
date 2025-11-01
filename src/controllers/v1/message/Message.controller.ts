// src/controllers/v1/message/Message.controller.ts
import { Request, Response, NextFunction } from "express";
import Message from "@/models/Message.model";
import { Subscription, TeacherSubject, Teacher, User } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

/**
 * Send a direct message between teacher and student
 * Only works if student has an active subscription to any of the teacher's subjects
 */
export const sendMessage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { receiverId, message } = req.body;
    const user = (req as any).user as User;

    if (!user) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized",
      });
    }

    const senderId = user.id;

    // Check if sender and receiver are different
    if (senderId === receiverId) {
      throw new ApiError({
        status: 400,
        message: "You cannot send a message to yourself",
      });
    }

    // Verify receiver exists
    const receiver = await User.findByPk(receiverId);
    if (!receiver) {
      throw new ApiError({
        status: 404,
        message: "Receiver not found",
      });
    }

    // Find active subscription between these two users
    const now = new Date();
    let activeSubscription: Subscription | null = null;
    let teacherId: number;
    let studentId: number;

    // Load sender with teacher/student relations
    const senderWithRelations = await User.findByPk(senderId, {
      include: [{ model: Teacher, as: "teacher" }],
    });

    const receiverWithRelations = await User.findByPk(receiverId, {
      include: [{ model: Teacher, as: "teacher" }],
    });

    // Determine who is teacher and who is student
    if (senderWithRelations?.teacher && !receiverWithRelations?.teacher) {
      // Sender is teacher, receiver is student
      teacherId = senderWithRelations.teacher.id;
      studentId = receiverId;
    } else if (
      receiverWithRelations?.teacher &&
      !senderWithRelations?.teacher
    ) {
      // Receiver is teacher, sender is student
      teacherId = receiverWithRelations.teacher.id;
      studentId = senderId;
    } else {
      throw new ApiError({
        status: 403,
        message: "Messages can only be sent between a teacher and a student",
      });
    }

    // Find any active subscription between this teacher and student
    activeSubscription = await Subscription.findOne({
      where: {
        studentId,
        status: SubscriptionStatus.ACTIVE,
      },
      include: [
        {
          model: TeacherSubject,
          as: "teacherSubject",
          where: { teacherId },
          required: true,
        },
      ],
    });

    if (!activeSubscription) {
      throw new ApiError({
        status: 403,
        message:
          "No active subscription found. The student must have an active subscription to one of the teacher's subjects to exchange messages.",
      });
    }

    // Validate subscription date range
    if (
      activeSubscription.startDate > now ||
      activeSubscription.endDate < now
    ) {
      throw new ApiError({
        status: 403,
        message: "The subscription is not currently active",
      });
    }

    // Create the message
    const newMessage = await Message.create({
      senderId,
      receiverId,
      subscriptionId: activeSubscription.id,
      message,
      read: false,
    });

    // Fetch message with sender and receiver details
    const messageWithDetails = await Message.findByPk(newMessage.id, {
      include: [
        {
          model: User,
          as: "sender",
          attributes: ["id", "fullName", "email", "role", "phone", "gender"],
        },
        {
          model: User,
          as: "receiver",
          attributes: ["id", "fullName", "email", "role", "phone", "gender"],
        },
      ],
    });

    new ApiResponse({
      status: 201,
      message: "Message sent successfully",
      data: messageWithDetails,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

/**
 * Get all messages between current user and another user
 * Messages are filtered by subscription
 */
export const getMessages = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = req.params;
    const currentUser = (req as any).user as User;
    const { page = 1, limit = 100 } = req.query;

    if (!currentUser) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized",
      });
    }

    const otherUserId = parseInt(userId, 10);

    // Verify other user exists
    const otherUser = await User.findByPk(otherUserId);
    if (!otherUser) {
      throw new ApiError({
        status: 404,
        message: "User not found",
      });
    }

    // Find subscription between these users
    const now = new Date();
    let activeSubscription: Subscription | null = null;
    let teacherId: number;
    let studentId: number;

    const currentUserWithRelations = await User.findByPk(currentUser.id, {
      include: [{ model: Teacher, as: "teacher" }],
    });

    const otherUserWithRelations = await User.findByPk(otherUserId, {
      include: [{ model: Teacher, as: "teacher" }],
    });

    // Determine who is teacher and who is student
    if (currentUserWithRelations?.teacher && !otherUserWithRelations?.teacher) {
      teacherId = currentUserWithRelations.teacher.id;
      studentId = otherUserId;
    } else if (
      otherUserWithRelations?.teacher &&
      !currentUserWithRelations?.teacher
    ) {
      teacherId = otherUserWithRelations.teacher.id;
      studentId = currentUser.id;
    } else {
      throw new ApiError({
        status: 403,
        message:
          "Messages can only be exchanged between a teacher and a student",
      });
    }

    // Find any active subscription
    activeSubscription = await Subscription.findOne({
      where: {
        studentId,
        status: SubscriptionStatus.ACTIVE,
      },
      include: [
        {
          model: TeacherSubject,
          as: "teacherSubject",
          where: { teacherId },
          required: true,
        },
      ],
    });

    if (!activeSubscription) {
      throw new ApiError({
        status: 403,
        message: "No active subscription found between these users",
      });
    }

    // Calculate pagination
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const offset = (pageNum - 1) * limitNum;

    // Fetch messages
    const { rows: messages, count: total } = await Message.findAndCountAll({
      where: {
        subscriptionId: activeSubscription.id,
      },
      include: [
        {
          model: User,
          as: "sender",
          attributes: ["id", "fullName", "email", "role", "phone", "gender"],
        },
        {
          model: User,
          as: "receiver",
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
        subscription: {
          id: activeSubscription.id,
          startDate: activeSubscription.startDate,
          endDate: activeSubscription.endDate,
          status: activeSubscription.status,
        },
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

/**
 * Get all conversations for the current user
 * Returns list of users they have messaged with
 */
export const getConversations = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const currentUser = (req as any).user as User;

    if (!currentUser) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized",
      });
    }

    // Get all subscriptions where user is involved (either as student or teacher)
    const currentUserWithRelations = await User.findByPk(currentUser.id, {
      include: [{ model: Teacher, as: "teacher" }],
    });

    let subscriptions: Subscription[] = [];

    if (currentUserWithRelations?.teacher) {
      // User is a teacher - find all active subscriptions to their subjects
      subscriptions = await Subscription.findAll({
        where: {
          status: SubscriptionStatus.ACTIVE,
        },
        include: [
          {
            model: TeacherSubject,
            as: "teacherSubject",
            where: { teacherId: currentUserWithRelations.teacher.id },
            required: true,
          },
          {
            model: User,
            as: "student",
            attributes: ["id", "fullName", "email", "role", "phone", "gender"],
          },
        ],
      });
    } else {
      // User is a student - find their active subscriptions
      subscriptions = await Subscription.findAll({
        where: {
          studentId: currentUser.id,
          status: SubscriptionStatus.ACTIVE,
        },
        include: [
          {
            model: TeacherSubject,
            as: "teacherSubject",
            include: [
              {
                model: Teacher,
                as: "teacher",
                include: [
                  {
                    model: User,
                    as: "user",
                    attributes: [
                      "id",
                      "fullName",
                      "email",
                      "role",
                      "phone",
                      "gender",
                    ],
                  },
                ],
              },
            ],
          },
        ],
      });
    }

    // Get last message for each subscription
    const conversations = await Promise.all(
      subscriptions.map(async (subscription) => {
        const lastMessage = await Message.findOne({
          where: { subscriptionId: subscription.id },
          order: [["createdAt", "DESC"]],
          include: [
            {
              model: User,
              as: "sender",
              attributes: ["id", "fullName"],
            },
          ],
        });

        const unreadCount = await Message.count({
          where: {
            subscriptionId: subscription.id,
            receiverId: currentUser.id,
            read: false,
          },
        });

        // Determine the other user
        let otherUser;
        if (currentUserWithRelations?.teacher) {
          otherUser = subscription.student;
        } else {
          otherUser = subscription.teacherSubject?.teacher?.user;
        }

        return {
          subscriptionId: subscription.id,
          otherUser,
          lastMessage: lastMessage
            ? {
                message: lastMessage.message,
                createdAt: lastMessage.createdAt,
                sender: lastMessage.sender,
              }
            : null,
          unreadCount,
        };
      })
    );

    // Filter out conversations without other user and sort by last message time
    const validConversations = conversations
      .filter((conv) => conv.otherUser)
      .sort((a, b) => {
        const timeA = a.lastMessage?.createdAt?.getTime() || 0;
        const timeB = b.lastMessage?.createdAt?.getTime() || 0;
        return timeB - timeA; // Most recent first
      });

    new ApiResponse({
      status: 200,
      message: "Conversations retrieved successfully",
      data: validConversations,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

/**
 * Mark messages as read
 */
export const markAsRead = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { messageIds } = req.body;
    const currentUser = (req as any).user as User;

    if (!currentUser) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized",
      });
    }

    if (!Array.isArray(messageIds) || messageIds.length === 0) {
      throw new ApiError({
        status: 400,
        message: "messageIds must be a non-empty array",
      });
    }

    // Update only messages where current user is receiver
    const [updatedCount] = await Message.update(
      { read: true },
      {
        where: {
          id: messageIds,
          receiverId: currentUser.id,
          read: false,
        },
      }
    );

    new ApiResponse({
      status: 200,
      message: `${updatedCount} message(s) marked as read`,
      data: { updatedCount },
    }).send(res);
  } catch (error) {
    next(error);
  }
};
