import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getTeacherByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherId } = req.params;

    const teacher = await User.findOne({
      where: { id: teacherId, role: "teacher" },
      attributes: { exclude: ["password"] },
      include: [{ model: Teacher, as: "teacher" }],
    });

    if (!teacher)
      throw new ApiError({ status: 404, message: "Teacher not found" });

    new ApiResponse({
      status: 200,
      message: "Teacher fetched successfully",
      data: teacher,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getTeacherByIdController;
