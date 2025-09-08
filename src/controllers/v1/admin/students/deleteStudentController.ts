// controllers/v1/admin/deleteStudentController.ts
import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";

const deleteStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const studentId = Number(req.params.id);
    if (!studentId) {
      return new ApiResponse({
        status: 400,
        message: "Invalid student ID",
      }).send(res);
    }

    const student = await User.findOne({
      where: { id: studentId, role: "student" },
    });
    if (!student) {
      return new ApiResponse({
        status: 404,
        message: "Student not found",
      }).send(res);
    }

    await student.destroy();

    new ApiResponse({
      status: 200,
      message: "Student deleted successfully",
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default deleteStudentController;
