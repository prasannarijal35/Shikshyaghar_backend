import { Request, Response } from "express";
import {
  Payment,
  Subscription,
  TeacherSubject,
  Teacher,
  User,
  GradeSubject,
} from "@/models";
import { PaymentStatus, PaymentMethod } from "@/enums";
import ApiResponse from "@/utils/apiResponse";

const getPayments = async (req: Request, res: Response) => {
  try {
    const payments = await Payment.findAll({
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: Subscription,
          include: [
            {
              model: TeacherSubject,
              include: [
                {
                  model: Teacher,
                  include: [
                    {
                      model: User,
                      attributes: ["id", "fullName", "email", "slug"],
                    },
                  ],
                },
                {
                  model: GradeSubject,
                  attributes: ["id", "gradeId", "subjectId", "price"],
                },
              ],
            },
            {
              model: User,
              as: "student",
              attributes: ["id", "fullName", "email", "slug"],
            },
          ],
        },
        {
          model: User,
          as: "payer",
          attributes: ["id", "fullName", "email", "slug"],
        },
      ],
    });

    return new ApiResponse({
      status: 200,
      message: "Payments retrieved successfully.",
      data: payments.map((p) => ({
        id: p.id,
        amount: p.amount,
        price: p.price,
        paymentMethod: p.paymentMethod,
        status: p.status,
        uId: p.uId,
        transactionId: p.transactionId,
        paymentDate: p.paymentDate,
        verifiedAt: p.verifiedAt,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
        student: {
          id: p.subscription?.student?.id,
          fullName: p.subscription?.student?.fullName,
          email: p.subscription?.student?.email,
        },
        teacher: {
          id: p.subscription?.teacherSubject?.teacher?.id,
          fullName: p.subscription?.teacherSubject?.teacher?.user?.fullName,
          email: p.subscription?.teacherSubject?.teacher?.user?.email,
        },
        gradeSubject: {
          id: p.subscription?.teacherSubject?.gradeSubject?.id,
          gradeId: p.subscription?.teacherSubject?.gradeSubject?.gradeId,
          subjectId: p.subscription?.teacherSubject?.gradeSubject?.subjectId,
        },
      })),
    }).send(res);
  } catch (error) {
    console.error("Error fetching payments:", error);
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch payments.",
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default getPayments;
