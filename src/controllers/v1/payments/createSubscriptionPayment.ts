import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import {
  Subscription,
  TeacherSubject,
  GradeSubject,
  Payment,
  User,
} from "@/models";
import { PaymentMethod, PaymentStatus } from "@/enums";
import { createKhaltiPaymentURL } from "@/utils";

interface CreatePaymentRequestBody {
  subscriptionId: number;
}

const createPayment = async (req: Request, res: Response) => {
  const { subscriptionId }: CreatePaymentRequestBody = req.body;

  if (!subscriptionId) {
    return res
      .status(400)
      .json({ error: "Missing required field: subscriptionId." });
  }

  try {
    // Fetch subscription along with TeacherSubject and GradeSubject
    const subscription = await Subscription.findByPk(subscriptionId, {
      include: [
        {
          model: TeacherSubject,
          include: [GradeSubject],
        },
      ],
    });

    if (!subscription)
      return res.status(404).json({ error: "Subscription not found." });

    // Fetch student
    const student = await User.findByPk(subscription.studentId);
    if (!student) return res.status(404).json({ error: "Student not found." });

    // Determine price
    let pricePerMonth = subscription.teacherSubject?.price;
    if (!pricePerMonth) {
      pricePerMonth = subscription.teacherSubject?.gradeSubject?.price;
    }
    if (!pricePerMonth)
      return res.status(404).json({ error: "Price not found." });

    const totalAmount = pricePerMonth * (subscription.duration || 1);

    const transaction = await Payment.sequelize!.transaction();

    try {
      // Create payment
      const payment = await Payment.create(
        {
          amount: totalAmount,
          price: pricePerMonth,
          subscriptionId: subscription.id,
          payerId: subscription.studentId,
          paymentMethod: PaymentMethod.KHALTI,
          status: PaymentStatus.PENDING,
          uId: uuidv4(),
          paymentDate: new Date(),
        },
        { transaction }
      );

      // Generate Khalti payment URL
      const khaltiResponse = await createKhaltiPaymentURL(payment, {
        name: student.fullName,
        email: student.email,
      });

      if (!khaltiResponse.payment_url) {
        await transaction.rollback();
        return res
          .status(500)
          .json({ error: "Failed to create Khalti payment URL." });
      }

      // Commit transaction
      await transaction.commit();

      return res.status(200).json({
        redirectUrl: khaltiResponse.payment_url,
        subscriptionId: subscription.id,
        paymentId: payment.id,
      });
    } catch (error) {
      await transaction.rollback();
      console.error("Transaction error:", error);
      return res
        .status(500)
        .json({
          error: "Internal server error",
          details: error instanceof Error ? error.message : error,
        });
    }
  } catch (error) {
    console.error("Controller error:", error);
    return res
      .status(500)
      .json({
        error: "Internal server error",
        details: error instanceof Error ? error.message : error,
      });
  }
};

export default createPayment;
