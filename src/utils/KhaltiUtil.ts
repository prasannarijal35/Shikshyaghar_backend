// src/utils/KhaltiUtil.ts
import axios from "axios";
import {
  Payment,
  Subscription,
  TeacherSubject,
  Subject,
  Grade,
} from "@/models";
import GradeSubject from "@/models/GradeSubject.model";

interface CustomerInfo {
  name: string;
  email: string;
}

const createKhaltiPaymentURL = async (
  payment: Payment,
  customer?: CustomerInfo
) => {
  // Fetch subscription with nested relations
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

  if (!subscription) throw new Error("Subscription not found");

  const teacherSubject = subscription.teacherSubject;
  if (!teacherSubject) throw new Error("TeacherSubject not found");

  const gradeSubject = teacherSubject.gradeSubject;
  if (!gradeSubject) throw new Error("GradeSubject not found");

  const subject = gradeSubject.subject;
  if (!subject) throw new Error("Subject not found");

  const amount = payment.amount;

  // Khalti payment payload
  const payload = {
    return_url: `${process.env.BACKEND_URL}/api/v1/orders/payment/verify/khalti`,
    website_url: process.env.FRONTEND_URL,
    amount: amount * 100, // Convert to paisa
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
      ? { name: customer.name, email: customer.email }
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
  } catch (error: any) {
    console.error(
      "Khalti payment URL creation failed:",
      error?.response?.data || error.message
    );
    throw new Error("Failed to create Khalti payment URL");
  }
};

export default createKhaltiPaymentURL;
