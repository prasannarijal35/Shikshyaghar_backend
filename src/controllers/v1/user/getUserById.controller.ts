import { Request, Response, NextFunction } from "express";
import { User, Student, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getUserByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["password"] }, // Exclude password
      include: [
        { model: Student, attributes: ["educationLevel", "bio", "gradeId"] },
        { model: Teacher, attributes: ["bio", "experience", "availability"] },
      ],
    });

    if (!user) {
      throw new ApiError({ status: 404, message: "User not found" });
    }

    new ApiResponse({
      status: 200,
      message: "User fetched successfully",
      data: user,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getUserByIdController;
