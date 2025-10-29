import { Request, Response, NextFunction } from "express";
import { Subscription, TeacherSubject } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";
import { Role } from "@/enums";
import { JwtUser } from "@/types/express";

type AuthenticatedRequest = Request & { user?: JwtUser };

const createSubscription = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const student = req.user;
    if (!student)
      return res.status(401).json({
        error: "Unauthorized: You must be logged in to perform this action.",
      });

    if (student.role !== Role.STUDENT)
      return res.status(403).json({
        error: "Forbidden: Only students can create subscriptions.",
      });

    const { teacherSubjectId, duration } = req.body;

    if (!teacherSubjectId || !duration)
      return res.status(400).json({
        error: "teacherSubjectId and duration are required.",
      });

    const teacherSubject = await TeacherSubject.findByPk(teacherSubjectId);
    if (!teacherSubject)
      return res.status(404).json({ error: "TeacherSubject not found." });

    // Check if student already has an active or pending subscription for this teacherSubject
    const existingSubscription = await Subscription.findOne({
      where: {
        studentId: student.id,
        teacherSubjectId,
        status: [SubscriptionStatus.PENDING, SubscriptionStatus.ACTIVE],
      },
    });

    if (existingSubscription) {
      return res.status(400).json({
        error:
          "You already have an active or pending subscription for this teacher subject.",
      });
    }

    // Calculate start & end date
    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + duration);

    // Create subscription
    const subscription = await Subscription.create({
      studentId: student.id,
      teacherSubjectId,
      duration,
      startDate,
      endDate,
      status: SubscriptionStatus.PENDING,
    });

    res.status(201).json({
      message: "Subscription created successfully.",
      subscriptionId: subscription.id,
      subscription,
    });
  } catch (err) {
    next(err);
  }
};

export default createSubscription;
