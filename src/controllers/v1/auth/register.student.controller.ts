import { Request, Response, NextFunction } from "express";
import User from "@/models/User.model";
import Student from "@/models/Student.model";
import ApiResponse from "@/utils/apiResponse";
import generateUniqueSlug from "@/utils/slugify";
import Role from "@/enums/role";

const registerStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { fullName, email, password, phone, educationLevel, bio, gradeId } =
      req.body;

    const slug = await generateUniqueSlug({ model: User, text: fullName });

    const user = await User.create({
      fullName,
      email,
      password,
      role: Role.STUDENT,
      phone,
      slug,
    });

    const student = await Student.create({
      userId: user.id,
      educationLevel: educationLevel || null,
      bio: bio || null,
      gradeId: gradeId || null,
    });

    return new ApiResponse({
      status: 201,
      message: "Student registered successfully",
      data: { user, student },
    }).send(res);
  } catch (err) {
    next(err);
  }
};

export default registerStudentController;
