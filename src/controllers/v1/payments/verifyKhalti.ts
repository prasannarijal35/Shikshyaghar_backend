// src/controllers/verifyKhaltiController.ts
import axios from "axios";
import { Request, Response } from "express";
import { Payment, Subscription } from "@/models";
import PaymentStatus from "@/enums/paymentStatus";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const verifyKhalti = async (req: Request, res: Response) => {
  const { pidx } = req.query;

  if (!pidx || typeof pidx !== "string") {
    return res.redirect(
      `${process.env.FRONTEND_URL}/payment-failed?error=invalid_pidx`
    );
  }

  try {
    // Find payment by pidx
    const payment = await Payment.findOne({
      where: { uId: pidx },
      include: [Subscription],
    });

    if (!payment || !payment.subscription) {
      return res.redirect(
        `${process.env.FRONTEND_URL}/payment-failed?error=payment_not_found`
      );
    }

    //  Call Khalti Lookup API
    const khaltiResponse = await axios.post(
      "https://a.khalti.com/api/v2/epayment/lookup/",
      { pidx },
      {
        headers: {
          Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const { status, total_amount } = khaltiResponse.data;

    if (status === "Completed" && total_amount === payment.amount) {
      //  Mark payment successful
      await payment.update({
        status: PaymentStatus.SUCCESS,
        verifiedAt: new Date(),
      });

      // Find latest subscription for the same student + teacherSubject
      const latestSubscription = await Subscription.findOne({
        where: {
          studentId: payment.subscription.studentId,
          teacherSubjectId: payment.subscription.teacherSubjectId,
        },
        order: [["endDate", "DESC"]],
      });

      // If there’s an active subscription, start after it ends
      const startDate =
        latestSubscription && latestSubscription.endDate > new Date()
          ? latestSubscription.endDate
          : new Date();

      const endDate = new Date(startDate);
      endDate.setMonth(
        endDate.getMonth() + (payment.subscription.duration || 1)
      );

      // Activate the new subscription
      await payment.subscription.update({
        status: SubscriptionStatus.ACTIVE,
        startDate,
        endDate,
      });

      return res.redirect(`${process.env.FRONTEND_URL}/payment-success`);
    } else {
      // Payment failed
      await payment.update({ status: PaymentStatus.FAILED });
      await payment.subscription.update({ status: SubscriptionStatus.FAILED });

      return res.redirect(
        `${process.env.FRONTEND_URL}/payment-failed?error=verification_failed`
      );
    }
  } catch (error) {
    console.error("Error verifying Khalti payment:", error);
    return res.redirect(
      `${process.env.FRONTEND_URL}/payment-failed?error=internal_server_error`
    );
  }
};

export default verifyKhalti;
