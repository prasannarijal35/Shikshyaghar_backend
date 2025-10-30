import axios from "axios";
import {  User } from "@/models";

export const createKhaltiPaymentURL = async (
  subscription: any,
  returnUrl?: string
) => {
  const amountToPay = subscription.teacherSubject.price;

  const payload = {
    return_url:
      returnUrl || `${process.env.APP_URL}/api/v1/membership/payment/verify/khalti`,
    website_url: process.env.APP_URL, 
    amount: amountToPay * 100, 
    purchase_order_id: `subscription_${subscription.id}_${
      1
    }_${Date.now()}`,
    purchase_order_name: `Subscription`,
    customer_info: {
      name: "Student",
      email: "abhinav777@gmail.com",
    },
    product_details: [
      {
        identity: subscription.id.toString(),
        name: "Subscription",
        total_price: amountToPay * 100,
        quantity: 1,
        unit_price: amountToPay * 100,
      },
    ],
  };

  const response = await axios.post(
    "https://khalti.com/api/v2/epayment/initiate/",
    payload,
    {
      headers: {
        Authorization: `key ${process.env.KHALTI_SECRET_KEY}`,
      },
    }
  );

  return response.data;
};

export const verifyKhaltiPayment = async (pidx: string) => {
  const response = await axios.post(
    `https://khalti.com/api/v2/epayment/lookup/`,
    {
      pidx,
    },
    {
      headers: {
        Authorization: `key ${process.env.KHALTI_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};