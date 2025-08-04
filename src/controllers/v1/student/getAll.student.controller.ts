import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import Role from "@/enums/role";

const getAllStudentsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const students = await User.findAll({
      where: { role: Role.STUDENT },
      attributes: { exclude: ["password"] },
    });

    new ApiResponse({
      status: 200,
      message: "Students fetched successfully",
      data: students,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getAllStudentsController;
