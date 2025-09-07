import { Request, Response, NextFunction } from "express";
import { User } from "@/models/User.model";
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

    const role = Role.STUDENT; // enforce student role

    const slug = await generateUniqueSlug({ model: User, text: fullName });

    const user = await User.create({
      fullName,
      email,
      password,
      role,
      phone: phone ? String(phone) : undefined,
      slug,
    });

    // Create linked student profile
    await Student.create({
      userId: user.id,
      educationLevel,
      bio,
      gradeId,
    });

    const { password: _, ...userData } = user.get();

    new ApiResponse({
      status: 201,
      message: "Student registered successfully.",
      data: { user: userData },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default registerStudentController;
