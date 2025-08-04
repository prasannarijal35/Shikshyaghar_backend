import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const deleteTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;

    // Find the User with role teacher
    const user = await User.findOne({ where: { id, role: "teacher" } });
    if (!user) {
      return next(new ApiError({ status: 404, message: "Teacher not found" }));
    }

    // Find the related Teacher record
    const teacher = await Teacher.findOne({ where: { userId: user.id } });

    // Delete Teacher record first if exists
    if (teacher) {
      await teacher.destroy();
    }

    // Delete User record
    await user.destroy();

    new ApiResponse({
      status: 200,
      message: "Teacher deleted successfully",
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default deleteTeacherController;
