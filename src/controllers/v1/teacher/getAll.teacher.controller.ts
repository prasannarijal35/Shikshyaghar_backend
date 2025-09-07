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
    const teachers = await User.findAll({
      where: { role: "teacher" },
      attributes: { exclude: ["password"] },
      include: [
        {
          model: Teacher,
          as: "teacher", // Must match your association alias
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
