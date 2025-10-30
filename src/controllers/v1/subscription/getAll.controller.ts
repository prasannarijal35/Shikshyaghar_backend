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
import { Op } from "sequelize";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const getAll = async (req: Request, res: Response) => {
  try {
    // Pagination
    const page = parseInt((req.query.page as string) || "1", 10);
    const limit = parseInt((req.query.limit as string) || "10", 10);
    const offset = (page - 1) * limit;

    // Filters
    const { status, teacherName, subjectName } = req.query as {
      status?: SubscriptionStatus | "ALL";
      teacherName?: string;
      subjectName?: string;
    };

    const whereSubscription: any = {};
    if (status && status !== "ALL") whereSubscription.status = status;

    // Build include filters
    const teacherUserWhere = teacherName
      ? { fullName: { [Op.iLike]: `%${teacherName}%` } }
      : undefined;

    const subjectWhere = subjectName
      ? { name: { [Op.iLike]: `%${subjectName}%` } }
      : undefined;

    const { rows: subscriptions, count: total } =
      await Subscription.findAndCountAll({
        order: [["createdAt", "DESC"]],
        limit,
        offset,
        where: whereSubscription,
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
                    where: teacherUserWhere,
                  },
                ],
              },
              {
                model: GradeSubject,
                as: "gradeSubject",
                attributes: ["id", "gradeId", "subjectId", "price"],
                include: [
                  { model: Grade, as: "grade", attributes: ["id", "name"] },
                  {
                    model: Subject,
                    as: "subject",
                    attributes: ["id", "name"],
                    where: subjectWhere,
                  },
                ],
              },
            ],
          },
          {
            model: User, // Student info
            as: "student",
            attributes: ["id", "fullName", "email"],
          },
        ],
      });

    // Format response
    const formatted = subscriptions.map((sub) => ({
      id: sub.id,
      studentId: sub.studentId,
      studentName: sub.student?.fullName || null,
      studentEmail: sub.student?.email || null,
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
      message: "Subscriptions retrieved successfully",
      data: {
        subscriptions: formatted,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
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
