import { Request, Response, NextFunction } from "express";
import ApiResponse from "@/utils/apiResponse";
import { User, Student, Teacher } from "@/models";

const getAllUsersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ["password"] },
      include: [
        { model: Student, attributes: ["educationLevel", "bio", "gradeId"] },
        { model: Teacher, attributes: ["bio", "experience", "availability"] },
      ],
    });

    new ApiResponse({
      status: 200,
      message: "Users fetched successfully",
      data: users,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getAllUsersController;
