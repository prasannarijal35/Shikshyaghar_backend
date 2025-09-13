// controllers/v1/teacher/getMyProfileController.ts
import { Request, Response, NextFunction } from "express";
import {
  User,
  Teacher,
  TeacherSubject,
  GradeSubject,
  Grade,
  Subject,
} from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getMyProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.id; // from auth middleware

    if (!userId) {
      throw new ApiError({ status: 401, message: "Unauthorized" });
    }

    const user = await User.findOne({
      where: { id: userId, role: "teacher" },
      attributes: [
        "id",
        "fullName",
        "email",
        "phone",
        "gender",
        "birthYear",
        "address",
        "slug",
      ],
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
              include: [
                {
                  model: GradeSubject,
                  as: "gradeSubject",
                  include: [
                    { model: Grade, attributes: ["id", "name"] },
                    { model: Subject, attributes: ["id", "name"] },
                  ],
                },
              ],
            },
          ],
        },
      ],
    });

    if (!user)
      throw new ApiError({ status: 404, message: "Teacher not found" });

    new ApiResponse({
      status: 200,
      message: "Profile fetched successfully",
      data: user,
    }).send(res);
  } catch (err) {
    next(err);
  }
};

export default getMyProfileController;
