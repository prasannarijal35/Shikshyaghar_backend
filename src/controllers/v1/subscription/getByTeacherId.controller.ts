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
import SubscriptionStatus from "@/enums/subscriptionStatus";

type AuthenticatedRequest = Request & { user?: { id: number; role: string } };

const getAllTeacherSubscriptions = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    
    const user = req.user;
    if (!user) {
      return new ApiResponse({
        status: 401,
        message: "Unauthorized: You must be logged in",
      }).send(res);
    }

    const teacher = await Teacher.findOne({
      where: { userId: user.id },
    });

    if (!teacher) {
      return new ApiResponse({
        status: 401,
        message: "teacher not authorized",
      }).send(res);
    }

    // Pagination parameters
    const page = parseInt((req.query.page as string) || "1", 10);
    const limit = parseInt((req.query.limit as string) || "10", 10);
    const offset = (page - 1) * limit;

    const { status } = req.query as { status?: SubscriptionStatus | "ALL" };

    // Fetch subscriptions for this teacher including student info
    const { rows: subscriptions, count: total } =
      await Subscription.findAndCountAll({
        order: [["createdAt", "DESC"]],
        limit,
        offset,
        include: [
          {
            model: TeacherSubject,
            as: "teacherSubject",
            where: { teacherId: teacher.id },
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
          {
            model: User, // <-- directly include User as student
            as: "student",
            attributes: ["id", "fullName", "email"],
          },
        ],
        where: status && status !== "ALL" ? { status } : undefined,
      });

    // Auto-update expired subscriptions
    const now = new Date();
    for (const sub of subscriptions) {
      if (
        sub.endDate &&
        sub.endDate < now &&
        sub.status !== SubscriptionStatus.EXPIRED
      ) {
        sub.status = SubscriptionStatus.EXPIRED;
        await sub.save();
      }
    }

    // Format subscriptions
    const formatted = subscriptions.map((sub) => ({
      id: sub.id,
      studentId: sub.studentId,
      studentName: sub.student?.fullName || null,
      studentEmail: sub.student?.email || null,
      teacherSubjectId: sub.teacherSubjectId,
      teacherSubject: sub.teacherSubject || null,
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
      duration: sub.duration,
      startDate: sub.startDate,
      endDate: sub.endDate,
      status: sub.status,
      createdAt: sub.createdAt,
      updatedAt: sub.updatedAt,
    }));

    return new ApiResponse({
      status: 200,
      message: "Subscriptions for your students retrieved successfully",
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

export default getAllTeacherSubscriptions;
