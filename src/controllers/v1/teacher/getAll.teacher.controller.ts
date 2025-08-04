import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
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
          as: "teacher", // Make sure this alias matches your model association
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
