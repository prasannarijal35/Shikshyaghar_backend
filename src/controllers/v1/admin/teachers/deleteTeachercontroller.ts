// controllers/v1/admin/deleteTeacherController.ts
import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";

const deleteTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherId } = req.params;

    // Find teacher by ID
    const teacher = await Teacher.findByPk(teacherId, { include: [User] });

    if (!teacher) {
      return new ApiResponse({
        status: 404,
        message: "Teacher not found",
      }).send(res);
    }

    // Delete user (will cascade delete teacher if FK is set with CASCADE)
    await User.destroy({ where: { id: teacher.userId } });

    new ApiResponse({
      status: 200,
      message: "Teacher deleted successfully",
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default deleteTeacherController;
