import {
  Payment,
  Subscription,
  TeacherSubject,
  Subject,
  Grade,
} from "@/models";
import GradeSubject from "@/models/GradeSubject.model";

import axios from "axios";

const createKhaltiPaymentURL = async (
  payment: Payment,
  customer?: { name: string; email: string }
) => {
  const subscription = await Subscription.findByPk(payment.subscriptionId, {
    include: [
      {
        model: TeacherSubject,
        include: [
          {
            model: GradeSubject,
            include: [Subject, Grade],
          },
        ],
      },
    ],
  });

  if (!subscription) {
    throw new Error("Subscription not found");
  }

  const teacherSubject = subscription.teacherSubject;
  const gradeSubject = teacherSubject.gradeSubject;
  const subject = gradeSubject.subject;

  const amount = payment.amount;

  const payload = {
    return_url: `${process.env.BACKEND_URL}/api/v1/orders/payment/verify/khalti`,
    website_url: process.env.FRONTEND_URL,
    amount: amount * 100,
    purchase_order_id: `PAY-${payment.id}`,
    purchase_order_name: subject.name,
    product_details: [
      {
        identity: teacherSubject.id.toString(),
        name: subject.name,
        total_price: amount * 100,
        quantity: 1,
        unit_price: amount * 100,
      },
    ],
    customer_info: customer
      ? {
          name: customer.name,
          email: customer.email,
        }
      : undefined,
  };

  try {
    const response = await axios.post(
      "https://khalti.com/api/v2/epayment/initiate/",
      payload,
      {
        headers: {
          Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Khalti payment URL creation failed:", error);
    throw new Error("Failed to create Khalti payment URL");
  }
};

export default createKhaltiPaymentURL;
