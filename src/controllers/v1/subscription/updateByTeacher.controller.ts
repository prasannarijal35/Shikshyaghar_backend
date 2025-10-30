import { Request, Response, NextFunction } from "express";
import { Subscription, Teacher, TeacherSubject } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";

type AuthenticatedRequest = Request & {
  user?: { id: number; role: string; teacherId?: number };
};

const updateSubscriptionByTeacher = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const teacherUserId = req.user?.id;

    if (!teacherUserId) {
      return res
        .status(401)
        .json({ error: "Unauthorized: You must be logged in." });
    }

    // 1️ Find teacher profile linked to logged-in user
    const teacher = await Teacher.findOne({ where: { userId: teacherUserId } });
    if (!teacher) {
      return res
        .status(403)
        .json({ error: "Forbidden: You are not a teacher." });
    }

    const teacherId = teacher.id;
    const { id } = req.params; // subscriptionId from route
    const { teacherSubjectId, duration, status } = req.body;

    // 2️ Find the subscription first
    const subscription = await Subscription.findByPk(id);
    if (!subscription) {
      return res.status(404).json({ error: "Subscription not found." });
    }

    // 3️ Ensure the subscription belongs to this teacher
    const teacherSubject = await TeacherSubject.findOne({
      where: { id: subscription.teacherSubjectId },
    });

    if (!teacherSubject || teacherSubject.teacherId !== teacherId) {
      return res.status(403).json({
        error:
          "Forbidden: You can only update subscriptions related to your subjects.",
      });
    }

    // 4️ Allow updating teacherSubjectId (if they want to switch)
    if (teacherSubjectId) {
      const newTeacherSubject = await TeacherSubject.findOne({
        where: { id: teacherSubjectId, teacherId },
      });
      if (!newTeacherSubject) {
        return res.status(404).json({
          error: "TeacherSubject not found or does not belong to you.",
        });
      }
      subscription.teacherSubjectId = teacherSubjectId;
    }

    // 5️ Update duration and recalculate endDate
    if (duration) {
      subscription.duration = duration;
      const startDate = subscription.startDate || new Date();
      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + duration);
      subscription.endDate = endDate;
    }

    // 6️ Update status if valid
    if (status && Object.values(SubscriptionStatus).includes(status)) {
      subscription.status = status;
    }

    await subscription.save();

    return res.status(200).json({
      message: "Subscription updated successfully.",
      subscription,
    });
  } catch (error) {
    console.error("Teacher update subscription error:", error);
    next(error);
  }
};

export default updateSubscriptionByTeacher;
