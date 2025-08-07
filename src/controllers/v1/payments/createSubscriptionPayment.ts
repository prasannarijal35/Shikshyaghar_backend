import { Request, Response } from "express";
import { Subscription, Payment, TeacherSubject, User } from "@/models";
import { ApiError, ApiResponse, createKhaltiPaymentURL } from "@/utils";
import { PaymentMethod, PaymentStatus } from "@/enums";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const createSubscriptionPayment = async (req: Request, res: Response) => {
  const user = req.user; // From auth middleware
  if (!user) {
    throw new ApiError({
      status: 401,
      message: "Authentication failed. User not found.",
    });
  }

  const { teacherSubjectId } = req.body;

  const teacherSubject = await TeacherSubject.findByPk(teacherSubjectId, {
    include: ["gradeSubject"],
  });

  if (!teacherSubject) {
    throw new ApiError({
      status: 404,
      message: "TeacherSubject not found",
    });
  }

  try {
    // Create subscription with default status PENDING and current dates
    const subscription = await Subscription.create({
      studentId: user.id,
      teacherSubjectId: teacherSubject.id,
      startDate: new Date(),
      endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)), // example: 1 month
      duration: 1, // 1 month duration
      status: SubscriptionStatus.PENDING,
    });

    const price = teacherSubject.price ?? teacherSubject.gradeSubject?.price;

    const payment = await Payment.create({
      subscriptionId: subscription.id,
      studentId: user.id,
      price,
      paymentMethod: PaymentMethod.KHALTI,
      status: PaymentStatus.PROCESSING,
      paymentDate: new Date(),
    });

    const khaltiPayment = await createKhaltiPaymentURL(payment);
    await payment.update({
      uid: khaltiPayment.pidx,
    });

    new ApiResponse({
      data: khaltiPayment,
      message: "Subscription payment created successfully",
    }).send(res);
  } catch (error) {
    console.error("Error creating subscription payment:", error);
    throw new ApiError({
      status: 500,
      message: "Failed to create subscription payment",
    });
  }
};

export default createSubscriptionPayment;
