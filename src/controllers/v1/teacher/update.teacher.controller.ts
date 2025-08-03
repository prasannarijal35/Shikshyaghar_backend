import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import { UserRole } from "@/models/user.model";

const updateStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;
    const student = await User.findOne({
      where: { id, role: "student" as UserRole },
    });

    if (!student) {
      return next(new ApiError({ status: 404, message: "Student not found" }));
    }

    let slug = student.slug;
    if (req.body.fullName && req.body.fullName !== student.fullName) {
      slug = await generateUniqueSlug({
        model: User,
        text: req.body.fullName,
        id: student.id,
      });
    }

    await student.update({ ...req.body, role: "student" as UserRole, slug });

    const updatedStudent = await User.findOne({
      where: { id, role: "student" },
      attributes: { exclude: ["password"] },
    });

    new ApiResponse({
      status: 200,
      message: "Student updated successfully",
      data: updatedStudent,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default updateStudentController;
