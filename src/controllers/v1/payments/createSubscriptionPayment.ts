import { Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import {
  Payment,
  Subscription,
  TeacherSubject,
  GradeSubject,
  User,
} from "@/models";
import { PaymentMethod } from "@/enums";
import PaymentStatus from "@/enums/paymentStatus";
import SubscriptionStatus from "@/enums/subscriptionStatus";
import { createKhaltiPaymentURL } from "@/utils";
import { JwtUser } from "@/types/express";
import { Request as ExpressRequest } from "express";

type AuthenticatedRequest = ExpressRequest & { user?: JwtUser };

const createSubscriptionPayment = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const studentId = req.user?.id;
    if (!studentId)
      return res
        .status(401)
        .json({
          error:
            "Unauthorized: You must be logged in as a student to perform this action.",
        });

    const { teacherSubjectId, duration } = req.body;
    if (!teacherSubjectId || !duration)
      return res
        .status(400)
        .json({ error: "Missing teacherSubjectId or duration." });

    if (typeof duration !== "number" || duration < 1)
      return res
        .status(400)
        .json({ error: "Duration must be a positive number." });

    const teacherSubject = await TeacherSubject.findByPk(teacherSubjectId);
    if (!teacherSubject)
      return res.status(404).json({ error: "TeacherSubject not found." });

    const student = await User.findByPk(studentId);
    if (!student) return res.status(404).json({ error: "Student not found." });

    const gradeSubject = await GradeSubject.findByPk(
      teacherSubject.gradeSubjectId
    );
    const pricePerMonth = teacherSubject.price || gradeSubject?.price;
    if (!pricePerMonth)
      return res.status(404).json({ error: "Price not found." });

    const totalAmount = pricePerMonth * duration;

    // Start transaction
    const transaction = await Payment.sequelize!.transaction();

    try {
      // Find latest subscription for this student + teacherSubject
      const latestSubscription = await Subscription.findOne({
        where: { studentId, teacherSubjectId },
        order: [["endDate", "DESC"]],
        transaction,
      });

      const startDate =
        latestSubscription && latestSubscription.endDate > new Date()
          ? latestSubscription.endDate
          : new Date();

      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + duration);

      // Create subscription
      const subscription = await Subscription.create(
        {
          studentId,
          teacherSubjectId,
          duration,
          startDate,
          endDate,
          status: SubscriptionStatus.PENDING,
        },
        { transaction }
      );

      if (!subscription || !subscription.id) {
        await transaction.rollback();
        return res
          .status(500)
          .json({ error: "Failed to create subscription." });
      }

      // Create payment
      const payment = await Payment.create(
        {
          amount: totalAmount,
          price: pricePerMonth,
          subscriptionId: subscription.id,
          payerId: studentId,
          paymentMethod: PaymentMethod.KHALTI,
          status: PaymentStatus.PENDING,
          uId: uuidv4(),
          transactionId: null, // optional, will update after Khalti
          paymentDate: new Date(),
        },
        { transaction }
      );

      if (!payment || !payment.id) {
        await transaction.rollback();
        return res.status(500).json({ error: "Failed to create payment." });
      }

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

      // Commit transaction only after everything succeeds
      await transaction.commit();

      return res.status(200).json({
        redirectUrl: khaltiResponse.payment_url,
        subscriptionId: subscription.id,
        paymentId: payment.id,
      });
    } catch (error) {
      await transaction.rollback();
      console.error("Transaction error:", error);
      return res.status(500).json({
        error: "Internal server error",
        details: error instanceof Error ? error.message : error,
      });
    }
  } catch (error) {
    console.error("Controller error:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error instanceof Error ? error.message : error,
    });
  }
};

export default createSubscriptionPayment;
