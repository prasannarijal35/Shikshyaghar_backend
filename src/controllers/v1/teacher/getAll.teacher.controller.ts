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

const getAllTeachersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { gender, experience, gradeId, subjectId } = req.query;

    const teachers = await User.findAll({
      where: { role: "teacher" },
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
          where: {
            ...(gender ? { gender } : {}),
            ...(experience ? { experience: { $gte: experience } } : {}),
          },
          include: [
            {
              model: TeacherSubject,
              attributes: ["id"],
              include: [
                {
                  model: GradeSubject,
                  attributes: ["id"],
                  where:
                    gradeId || subjectId
                      ? {
                          ...(gradeId ? { gradeId } : {}),
                          ...(subjectId ? { subjectId } : {}),
                        }
                      : undefined,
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

    new ApiResponse({
      status: 200,
      message: "Teachers fetched successfully",
      data: teachers,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getAllTeachersController;
