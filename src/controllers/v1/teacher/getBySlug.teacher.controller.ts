import { Request, Response, NextFunction } from "express";
import { User, Teacher, TeacherSubject, GradeSubject, Grade, Subject } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getTeacherBySlugController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { slug } = req.params;

    const teacher = await User.findOne({
      where: { slug, role: "teacher" },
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
            "status",
            "createdAt",
            "updatedAt",
          ],
          include: [
            {
              model: TeacherSubject,
              attributes: ["id"],
              include: [
                {
                  model: GradeSubject,
                  attributes: ["id"],
                  include: [
                    {
                      model: Subject,
                      attributes: ["id", "name"],
                    },
                    {
                      model: Grade,
                      attributes: ["id", "name"],
                    },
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

    new ApiResponse({
      status: 200,
      message: "Teacher fetched successfully",
      data: teacher,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getTeacherBySlugController;
