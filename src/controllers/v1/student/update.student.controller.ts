import { Request, Response, NextFunction } from "express";
import { User, Student } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import Role from "@/enums/role";

const updateStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = parseInt(req.params.id, 10);
    const student = await User.findOne({ where: { id, role: Role.STUDENT } });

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

    await student.update({ ...req.body, role: Role.STUDENT, slug });

    // Refetch updated student with related student details (optional)
    const updatedStudent = await User.findOne({
      where: { id, role: Role.STUDENT },
      attributes: { exclude: ["password"] },
      include: [{ model: Student, as: "student" }],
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
