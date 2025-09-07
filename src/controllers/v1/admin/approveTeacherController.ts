import { Request, Response, NextFunction } from "express";
import { Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { TeacherStatus } from "@/enums";

const approveTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherId } = req.params;

    const teacher = await Teacher.findByPk(teacherId);
    if (!teacher)
      throw new ApiError({ status: 404, message: "Teacher not found" });

    teacher.status = TeacherStatus.APPROVED;
    await teacher.save();

    new ApiResponse({
      status: 200,
      message: "Teacher approved successfully",
      data: teacher,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default approveTeacherController;
