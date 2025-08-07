import { createKhaltiPaymentURL } from "@/utils";
import { Request, Response } from "express";
import { Payment, Subscription, User } from "@/models";
import { PaymentStatus } from "@/enums";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const verifyKhalti = async (req: Request, res: Response) => {
  const { pidx } = req.query;

  if (!pidx || typeof pidx !== "string") {
    return res.redirect("http://localhost:3000/payment-failed");
  }

  try {
    const payment = await Payment.findOne({
      where: { uid: pidx },
      include: [Subscription],
    });

    if (!payment || !payment.subscription) {
      return res.redirect("http://localhost:3000/payment-failed");
    }

    const subscription = payment.subscription;

    const user = await User.findByPk(subscription.studentId);
    if (!user) {
      return res.redirect("http://localhost:3000/payment-failed");
    }

    const paymentDetail = await createKhaltiPaymentURL(payment);

    if (paymentDetail.status === "Completed") {
      await payment.update({
        status: PaymentStatus.PAID,
        paymentDate: new Date(),
      });

      await subscription.update({
        status: SubscriptionStatus.ACTIVE,
      });

      return res.redirect("http://localhost:3000/payment-success");
    } else {
      await payment.update({
        status: PaymentStatus.UNPAID,
      });

      return res.redirect("http://localhost:3000/payment-failed");
    }
  } catch (error) {
    console.error("Error verifying Khalti payment:", error);
    return res.redirect("http://localhost:3000/payment-failed");
  }
};

export default verifyKhalti;
