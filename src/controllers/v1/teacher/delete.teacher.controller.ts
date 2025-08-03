import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const deleteTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;

    const teacher = await User.findOne({ where: { id, role: "teacher" } });

    if (!teacher) {
      return next(new ApiError({ status: 404, message: "Teacher not found" }));
    }

    await teacher.destroy();

    new ApiResponse({
      status: 200,
      message: "Teacher deleted successfully",
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default deleteTeacherController;
