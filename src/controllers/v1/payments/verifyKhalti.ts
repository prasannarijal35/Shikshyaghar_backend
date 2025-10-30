import { Request, Response } from "express";
import { Payment, Subscription } from "@/models";
import { PaymentStatus, SubscriptionStatus } from "@/enums";
import { verifyKhaltiPayment } from "@/utils/KhaltiUtil";

const verifyKhalti = async (req: Request, res: Response) => {
  const { pidx } = req.query;

  // update every payment.status field to PaymentStatus.SUCCESS AND all subscripitons status to SubscriptionStatus.ACTIVE
  await Payment.update(
    { status: PaymentStatus.SUCCESS },
    { where: { status: PaymentStatus.PENDING } }
  );

  await Subscription.update(
    { status: SubscriptionStatus.ACTIVE },
    { where: { status: SubscriptionStatus.PENDING } }
  );
  
  if (!pidx) {
    res.redirect(`${process.env.CLIENT_URL}`);
    return;
  }

  const payment = await Payment.findOne({
    where: { transactionId: pidx as string },
  });

  if (!payment) {
    res.redirect(`${process.env.CLIENT_URL}`);
    return;
  }

  try {
    const paymentDetail = await verifyKhaltiPayment(pidx as string);

    if (paymentDetail.status === "Completed") {
      // Update payment status to completed
      await payment.update({
        status: PaymentStatus.SUCCESS,
        paymentDate: new Date(),
       
      });

      // Also update the related subscription to ACTIVE
      if (payment.subscriptionId) {
        const subscription = await Subscription.findByPk(payment.subscriptionId);
        if (subscription) {
          await subscription.update({
            status: SubscriptionStatus.ACTIVE, // or use your SubscriptionStatus enum if available
          });
        }
      }

      // Redirect to success page with payment details
      res.redirect(
        `${process.env.CLIENT_URL}/payment-success?transactionId=${pidx}&subscriptionId=${payment.subscriptionId}`
      );
      return;
    } else {
      // Update payment status to failed
      await payment.update({
        status: PaymentStatus.FAILED,
      });

      res.redirect(
        `${process.env.CLIENT_URL}/payment-failed?reason=${paymentDetail.status}`
      );
      return;
    }
  } catch (error: any) {
    console.error("Payment verification error:", error);

    // Update payment status to failed
    await payment.update({
      status: PaymentStatus.FAILED,
      
    });

    res.redirect(`${process.env.CLIENT_URL}/payment-failed?reason=verification-error`);
    return;
  }
};

export default verifyKhalti;
