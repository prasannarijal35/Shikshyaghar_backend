import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import Role from "@/enums/role";

const deleteStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;

    // Find user with role STUDENT
    const student = await User.findOne({ where: { id, role: Role.STUDENT } });

    if (!student) {
      return next(new ApiError({ status: 404, message: "Student not found" }));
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
