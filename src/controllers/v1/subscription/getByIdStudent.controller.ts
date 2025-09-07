import { Request, Response } from "express";
import ApiResponse from "@/utils/apiResponse";
import {
  Subscription,
  TeacherSubject,
  Teacher,
  User,
  GradeSubject,
  Grade,
  Subject,
} from "@/models";

type AuthenticatedRequest = Request & { user?: { id: number; role: string } };

const getAllStudentSubscriptions = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const student = req.user;
    if (!student) {
      return new ApiResponse({
        status: 401,
        message: "Unauthorized: You must be logged in",
      }).send(res);
    }

    // Fetch only subscriptions for the logged-in student
    const subscriptions = await Subscription.findAll({
      where: { studentId: student.id },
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
              include: [
                { model: Grade, as: "grade", attributes: ["id", "name"] },
                { model: Subject, as: "subject", attributes: ["id", "name"] },
              ],
            },
          ],
        },
      ],
    });

    const formatted = subscriptions.map((sub) => ({
      id: sub.id,
      studentId: sub.studentId,
      teacherSubjectId: sub.teacherSubjectId,
      teacherId: sub.teacherSubject?.teacher?.id || null,
      teacherName: sub.teacherSubject?.teacher?.user?.fullName || null,
      teacherEmail: sub.teacherSubject?.teacher?.user?.email || null,
      teacherSlug: sub.teacherSubject?.teacher?.user?.slug || null,
      gradeSubjectId: sub.teacherSubject?.gradeSubject?.id || null,
      gradeId: sub.teacherSubject?.gradeSubject?.grade?.id || null,
      gradeName: sub.teacherSubject?.gradeSubject?.grade?.name || null,
      subjectId: sub.teacherSubject?.gradeSubject?.subject?.id || null,
      subjectName: sub.teacherSubject?.gradeSubject?.subject?.name || null,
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
      message: "Your subscriptions retrieved successfully",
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

export default getAllStudentSubscriptions;
