// src/utils/checkSubscription.ts
import Subscription from "@/models/subscriptions/subscription.model";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const checkSubscription = async (userId1: number, userId2: number) => {
  const now = new Date();

  // Try finding subscription where userId1 is teacher and userId2 is student
  const sub1 = await Subscription.findOne({
    where: {
      status: SubscriptionStatus.ACTIVE,
      startDate: { lte: now },
      endDate: { gte: now },
    },
    include: [
      {
        association: "teacherSubject",
        where: { teacherId: userId1 },
      },
    ],
  });

  if (sub1 && sub1.studentId === userId2) return sub1;

  // Try reverse: userId2 is teacher and userId1 is student
  const sub2 = await Subscription.findOne({
    where: {
      status: SubscriptionStatus.ACTIVE,
      startDate: { lte: now },
      endDate: { gte: now },
      studentId: userId1,
    },
    include: [
      {
        association: "teacherSubject",
        where: { teacherId: userId2 },
      },
    ],
  });

  return sub2 || null;
};

export default checkSubscription;
