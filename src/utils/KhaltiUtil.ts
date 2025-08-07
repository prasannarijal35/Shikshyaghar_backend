import {
  Payment,
  Subscription,
  TeacherSubject,
  Subject,
  Grade,
} from "@/models";
import GradeSubject from "@/models/GradeSubject.model";

import axios from "axios";

const createKhaltiPaymentURL = async (payment: Payment) => {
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

  const amount =
    payment.price || teacherSubject.price || gradeSubject.price || 0;

  const payload = {
    return_url: "http://localhost:8080/api/v1/payments/verify/khalti",
    website_url: "http://localhost:8080",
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

export default createKhaltiPaymentURL;
