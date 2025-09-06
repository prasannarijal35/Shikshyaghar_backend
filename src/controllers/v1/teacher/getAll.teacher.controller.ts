import { Request, Response, NextFunction } from "express";
import { User, Teacher, TeacherSubject, GradeSubject, Subject, Grade } from "@/models";
import ApiResponse from "@/utils/apiResponse";

const getAllTeachersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const teachers = await User.findAll({
      where: { role: "teacher" },
      include: [
        {
          model: Teacher,
          as: "teacher", // Make sure this alias matches your model 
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
                      model: Subject
                    }
                    ,
                    {
                      model: Grade,
                    }
                  ]
                }
              ],
            }
          ],
        },

      ],
      attributes: { exclude: ["password"] }, // Don't return passwords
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
