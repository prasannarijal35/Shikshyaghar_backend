// import axios from "axios";
// import { subscriptionPlan, User } from "@/models/subscriptions/subscriptionPlan.model";

// export const createKhaltiSubscriptionPaymentURL = async (plan: subscriptionPlan, user: User) => {
//   const amountToPay = plan.price;

//   const payload = {
//     return_url: "http://localhost:8080/api/v1/subscriptions/payment/verify/khalti",
//     website_url: "http://localhost:8080",
//     amount: Math.round(amountToPay * 100), // Khalti needs paisa
//     purchase_order_id: plan.id,
//     purchase_order_name: plan.name,
//     product_details: [
//       {
//         identity: plan.id,
//         name: plan.name,
//         total_price: Math.round(amountToPay * 100),
//         quantity: 1,
//         unit_price: Math.round(amountToPay * 100),
//       },
//     ],
//   };

//   try {
//     const response = await axios.post(
//       "https://khalti.com/api/v2/epayment/initiate/",
//       payload,
//       {
//         headers: {
//           Authorization: `key ${process.env.KHALTI_SECRET_KEY}`,
//           "Content-Type": "application/json",
//         },
//       }
//     );
//     return response.data;
//   } catch (error) {
//     console.error("Failed to initiate Khalti subscription payment", error);
//     throw error;
//   }
// };

// export const verifyKhaltiSubscriptionPayment = async (token: string) => {
//   try {
//     const response = await axios.post(
//       `https://khalti.com/api/v2/epayment/lookup/`,
//       {
//         pidx: token,
//       },
//       {
//         headers: {
//           Authorization: `key ${process.env.KHALTI_SECRET_KEY}`,
//           "Content-Type": "application/json",
//         },
//       }
//     );
//     return response.data;
//   } catch (error) {
//     console.error("Failed to verify Khalti subscription payment", error);
//     throw error;
//   }
// };
