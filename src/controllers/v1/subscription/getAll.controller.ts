import { Request, Response } from "express";
import ApiResponse from "@/utils/apiResponse";
import {
  Subscription,
  TeacherSubject,
  Teacher,
  User,
  GradeSubject,
} from "@/models";

const getAll = async (req: Request, res: Response) => {
  try {
    const subscriptions = await Subscription.findAll({
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: TeacherSubject,
          as: "teacherSubject",
          include: [
            {
              model: Teacher,
              as: "teacher",
              include: [
                {
                  model: User,
                  as: "user",
                  attributes: ["id", "fullName", "email", "role", "slug"],
                },
              ],
            },
            {
              model: GradeSubject,
              as: "gradeSubject",
              attributes: ["id", "gradeId", "subjectId", "price"],
            },
          ],
        },
      ],
    });

    // Optional: format for frontend
    const formatted = subscriptions.map((sub) => ({
      id: sub.id,
      studentId: sub.studentId,
      teacherSubjectId: sub.teacherSubjectId,
      teacherId: sub.teacherSubject?.teacher?.id || null,
      teacherName: sub.teacherSubject?.teacher?.user?.fullName || null,
      teacherEmail: sub.teacherSubject?.teacher?.user?.email || null,
      teacherSlug: sub.teacherSubject?.teacher?.user?.slug || null,
      gradeSubjectId: sub.teacherSubject?.gradeSubject?.id || null,
      gradeId: sub.teacherSubject?.gradeSubject?.gradeId || null,
      subjectId: sub.teacherSubject?.gradeSubject?.subjectId || null,
      price: sub.teacherSubject?.gradeSubject?.price || null,
      duration: sub.teacherSubject?.duration || null,
      startDate: sub.startDate,
      endDate: sub.endDate,
      status: sub.status,
      createdAt: sub.createdAt,
      updatedAt: sub.updatedAt,
    }));

    return new ApiResponse({
      status: 200,
      message: "Subscriptions retrieved successfully",
      data: formatted,
    }).send(res);
  } catch (error) {
    console.error(error);
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch subscriptions",
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default getAll;
