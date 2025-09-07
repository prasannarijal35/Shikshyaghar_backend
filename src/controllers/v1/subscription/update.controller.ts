import { Request, Response, NextFunction } from "express";
import { Subscription, TeacherSubject } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";

type AuthenticatedRequest = Request & { user?: { id: number; role: string } };

const updateSubscription = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const studentId = req.user?.id;
    if (!studentId) {
      return res
        .status(401)
        .json({ error: "Unauthorized: You must be logged in." });
    }

    const { id } = req.params; // subscriptionId from route
    const { teacherSubjectId, duration, status } = req.body;

    // Fetch subscription for the logged-in student
    const subscription = await Subscription.findOne({
      where: { id, studentId },
    });
    if (!subscription) {
      return res.status(404).json({ error: "Subscription not found." });
    }

    // Update teacherSubjectId if provided
    if (teacherSubjectId) {
      const teacherSubject = await TeacherSubject.findByPk(teacherSubjectId);
      if (!teacherSubject) {
        return res.status(404).json({ error: "TeacherSubject not found." });
      }
      subscription.teacherSubjectId = teacherSubjectId;
    }

    // Update duration and recalc endDate
    if (duration) {
      subscription.duration = duration;
      const startDate = subscription.startDate || new Date();
      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + duration);
      subscription.endDate = endDate;
    }

    // Update status only if valid
    if (status && Object.values(SubscriptionStatus).includes(status)) {
      subscription.status = status;
    }

    await subscription.save();

    return res.status(200).json({
      message: "Subscription updated successfully.",
      subscription,
    });
  } catch (error) {
    console.error("Update subscription error:", error);
    next(error);
  }
};

export default updateSubscription;
