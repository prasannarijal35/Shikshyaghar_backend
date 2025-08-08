import { createKhaltiPaymentURL } from "@/utils";
import { Request, Response } from "express";
import { Payment, Subscription, User } from "@/models";
import { PaymentStatus } from "@/enums";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const verifyKhalti = async (req: Request, res: Response) => {
  const { pidx } = req.query;

  if (!pidx || typeof pidx !== "string") {
    return res.redirect(
      `${process.env.FRONTEND_URL}/payment-failed?error=invalid_pidx`
    );
  }

  try {
    const payment = await Payment.findOne({
      where: { uId: pidx },
      include: [Subscription],
    });

    if (!payment || !payment.subscription) {
      return res.redirect(
        `${process.env.FRONTEND_URL}/payment-failed?error=payment_not_found`
      );
    }

    const khaltiResponse = await createKhaltiPaymentURL(payment);

    // Verify the payment status from Khalti and the amount
    if (
      khaltiResponse.status === PaymentStatus.PAID &&
      khaltiResponse.total_amount === payment.amount
    ) {
      // Payment is valid and the amount matches
      await payment.update({
        status: PaymentStatus.PAID,
        verifiedAt: new Date(),
      });

      await payment.subscription.update({
        status: SubscriptionStatus.ACTIVE,
      });

      return res.redirect(`${process.env.FRONTEND_URL}/payment-success`);
    } else {
      // Payment failed or amount mismatch
      await payment.update({
        status: PaymentStatus.UNPAID,
      });

      return res.redirect(
        `${process.env.FRONTEND_URL}/payment-failed?error=verification_failed`
      );
    }
  } catch (status) {
    status === PaymentStatus.FAILED;

    return res.redirect(
      `${process.env.FRONTEND_URL}/payment-failed?error=internal_server_error`
    );
  }
};

export default verifyKhalti;
