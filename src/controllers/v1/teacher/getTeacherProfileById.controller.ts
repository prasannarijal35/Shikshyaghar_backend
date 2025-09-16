// controllers/v1/teacher/getTeacherByIdController.ts
import { Request, Response, NextFunction } from "express";
import {
  User,
  Teacher,
  TeacherSubject,
  GradeSubject,
  Subject,
  Grade,
} from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getTeacherProfileByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;
    const loggedInUser = (req as any).user; // user from authMiddleware

    if (!loggedInUser) {
      return next(new ApiError({ status: 401, message: "Unauthorized" }));
    }

    const teacher = await User.findOne({
      where: { id, role: "teacher" },
      attributes: { exclude: ["password"] },
      include: [
        {
          model: Teacher,
          as: "teacher",
          attributes: [
            "id",
            "bio",
            "experience",
            "availability",
            "qualification",
            "profilePicture",
            "documentUrl",
            "status",
            "createdAt",
            "updatedAt",
          ],
          include: [
            {
              model: TeacherSubject,
              as: "teacherSubjects",
              attributes: ["id"],
              include: [
                {
                  model: GradeSubject,
                  as: "gradeSubject",
                  attributes: ["id"],
                  include: [
                    { model: Subject, attributes: ["id", "name"] },
                    { model: Grade, attributes: ["id", "name"] },
                  ],
                },
              ],
            },
          ],
        },
      ],
    });

    if (!teacher) {
      return next(new ApiError({ status: 404, message: "Teacher not found" }));
    }

    // ✅ Restrict access to the logged-in teacher
    if (teacher.id !== loggedInUser.id) {
      return next(
        new ApiError({
          status: 403,
          message: "Forbidden: You can only view your own profile",
        })
      );
    }

    new ApiResponse({
      status: 200,
      message: "Teacher fetched successfully",
      data: teacher,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getTeacherProfileByIdController;
