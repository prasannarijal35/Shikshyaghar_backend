import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getStudentByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;

    const student = await User.findOne({
      where: { id, role: "student" },
      attributes: { exclude: ["password"] },
    });

    if (!student) {
      return next(new ApiError({ status: 404, message: "Student not found" }));
    }

    new ApiResponse({
      status: 200,
      message: "Student fetched successfully",
      data: student,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getStudentByIdController;
