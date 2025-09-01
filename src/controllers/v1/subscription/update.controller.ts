// src/controllers/subscription/updateSubscriptionController.ts
import { Request, Response, NextFunction } from "express";
import { Subscription, TeacherSubject } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const updateSubscription = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const studentId = req.user?.id;
    if (!studentId) return res.status(401).json({ error: "Unauthorized" });

    const { id } = req.params; // subscriptionId from route
    const { teacherSubjectId, duration, status } = req.body;

    const subscription = await Subscription.findOne({
      where: { id, studentId },
    });
    if (!subscription)
      return res.status(404).json({ error: "Subscription not found" });

    // If teacherSubjectId is being updated, validate
    if (teacherSubjectId) {
      const teacherSubject = await TeacherSubject.findByPk(teacherSubjectId);
      if (!teacherSubject)
        return res.status(404).json({ error: "TeacherSubject not found" });
      subscription.teacherSubjectId = teacherSubjectId;
    }

    // If duration is updated, recalc endDate
    if (duration) {
      subscription.duration = duration;
      const startDate = subscription.startDate || new Date();
      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + duration);
      subscription.endDate = endDate;
    }

    // If status update is allowed (only certain values)
    if (status && Object.values(SubscriptionStatus).includes(status)) {
      subscription.status = status;
    }

    await subscription.save();

    res.status(200).json({ message: "Subscription updated", subscription });
  } catch (err) {
    next(err);
  }
};
export default updateSubscription;
