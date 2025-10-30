import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import {
  Subscription,
  TeacherSubject,
  GradeSubject,
  Teacher,
  User,
  Payment,
  Student,
} from "@/models";
import { PaymentMethod, PaymentStatus } from "@/enums";
import { createKhaltiPaymentURL } from "@/utils/KhaltiUtil";
import { ApiResponse } from "@/utils";

interface CreatePaymentRequestBody {
  subscriptionId: number;
  paymentMethod?: PaymentMethod;
}

const createPayment = async (req: Request, res: Response) => {
  const {
    subscriptionId,
  }: CreatePaymentRequestBody = req.body;

  if (!subscriptionId) {
    return res
      .status(400)
      .json({ error: "Missing required field: subscriptionId." });
  }

  const subscription = await Subscription.findOne({
    where: { id: subscriptionId },
    include: [
      { model: TeacherSubject },
    ],
  });

  try {
    const paymentUrl = await createKhaltiPaymentURL(subscription);

    await Payment.create({
      amount: subscription?.teacherSubject?.price || 10,
      price: subscription?.teacherSubject?.price || 10,
      subscriptionId: subscription?.id || 1,
      payerId: subscription?.student?.id || 1,
      paymentMethod: PaymentMethod.KHALTI,
      status: PaymentStatus.PENDING,
      uId: uuidv4(),
      transactionId: null,
      paymentDate: new Date(),
    });

    new ApiResponse({
      status: 200,
      data: {
        paymentUrl: paymentUrl,
      },
      message: "Payment URL created successfully.",
    }).send(res)

  } catch (error) {
    console.error("Error creating payment URL:", error);
    return res.status(500).json({ error: "Failed to create payment URL." });
  }
};

export default createPayment;
