import { Request, Response, NextFunction } from "express";
import { User, Student } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import Role from "@/enums/role";

const getStudentByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = parseInt(req.params.id, 10);

    const student = await User.findOne({
      where: { id, role: Role.STUDENT },
      attributes: { exclude: ["password"] },
      include: [{ model: Student, as: "student" }], // optional: include student details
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
