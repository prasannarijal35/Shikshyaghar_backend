// import { Request, Response } from "express";
// import { Payment, subscriptionPlan, User } from "@/models";
// import { PaymentMethod, PaymentStatus } from "@/enums";
// import { createKhaltiPaymentURL } from "@/utils/khaltiUtil";
// import ApiError from "@/utils/apiError";
// import ApiResponse from "@/utils/apiResponse";

// const createSubscriptionPayment = async (req: Request, res: Response) => {
//   try {
//     const { planId } = req.params;
//     const user: User = req.user!;

//     // Find the subscription plan
//     const plan = await subscriptionPlan.findByPk(planId);
//     if (!plan) {
//       throw new ApiError({
//         status: 404,
//         message: "Subscription plan not found",
//       });
//     }

//     // Calculate amount to pay from the plan's price
//     const amountToPay = plan.price;

//     // Create payment info (e.g., Khalti payment URL)
//     const paymentDetail = await createKhaltiPaymentURL(plan, user);

//     // Save payment record in DB
//     await Payment.create({
//       amount: amountToPay,
//       subscriptionPlanId: plan.id,
//       userId: user.id,
//       paymentMethod: PaymentMethod.KHALTI,
//       status: PaymentStatus.PENDING,
//       uid: paymentDetail.pidx, // unique payment id from Khalti or payment gateway
//     });

//     // Respond with payment details for client to continue
//     new ApiResponse({
//       data: paymentDetail,
//       message: "Subscription payment created successfully",
//     }).send(res);
//   } catch (error) {
//     if (error instanceof ApiError) {
//       return res.status(error.status).json({ message: error.message });
//     }
//     console.error(error);
//     res.status(500).json({ message: "Failed to create subscription payment" });
//   }
// };

// export default createSubscriptionPayment;
