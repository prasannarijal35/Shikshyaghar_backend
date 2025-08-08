import { createKhaltiPaymentURL } from "@/utils";
import { Request, Response } from "express";
import {
  GradeSubject,
  Payment,
  Subscription,
  TeacherSubject,
  User,
} from "@/models";
import { PaymentMethod, PaymentStatus } from "@/enums";
import SubscriptionStatus from "@/enums/subscriptionStatus";
import { v4 as uuidv4 } from "uuid";

interface CreatePaymentRequestBody {
  teacherSubjectId: number;
  studentId: number;
  duration: number;
}

const createPayment = async (req: Request, res: Response) => {
  const { studentId, teacherSubjectId, duration }: CreatePaymentRequestBody =
    req.body;

  if (!studentId || !teacherSubjectId || !duration) {
    return res.status(400).json({
      error:
        "Missing required fields: studentId, teacherSubjectId, or duration.",
    });
  }

  try {
    const teacherSubject = await TeacherSubject.findByPk(teacherSubjectId);
    if (!teacherSubject) {
      return res.status(404).json({ error: "Teacher subject not found." });
    }

    const student = await User.findByPk(studentId);
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }

    let pricePerMonth: number;
    if (teacherSubject.price) {
      pricePerMonth = teacherSubject.price;
    } else {
      const gradeSubject = await GradeSubject.findByPk(
        teacherSubject.gradeSubjectId
      );
      if (!gradeSubject) {
        return res
          .status(404)
          .json({ error: "Grade subject price not found." });
      }
      pricePerMonth = gradeSubject.price;
    }
    const totalAmount = pricePerMonth * duration;

    const transaction = await Payment.sequelize!.transaction();

    try {
      const subscription = await Subscription.create(
        {
          studentId,
          teacherSubjectId,
          duration,
          status: SubscriptionStatus.PENDING,
        },
        { transaction }
      );

      const payment = await Payment.create(
        {
          amount: totalAmount,
          price: pricePerMonth,
          subscriptionId: subscription.id,
          payerId: studentId,
          paymentMethod: PaymentMethod.KHALTI,
          status: PaymentStatus.PROCESSING,
          uId: uuidv4(),
          paymentDate: new Date(),
        },
        { transaction }
      );

      const khaltiResponse = await createKhaltiPaymentURL(payment, {
        name: student.fullName,
        email: student.email,
      });

      if (khaltiResponse.payment_url) {
        await transaction.commit();
        return res
          .status(200)
          .json({ redirectUrl: khaltiResponse.payment_url });
      } else {
        await transaction.rollback();
        return res
          .status(500)
          .json({ error: "Failed to create Khalti payment URL." });
      }
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    console.error("Error creating payment:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};

export default createPayment;
