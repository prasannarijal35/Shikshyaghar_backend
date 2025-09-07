import { Request, Response, NextFunction } from "express";
import { User } from "@/models/User.model";
import Teacher from "@/models/Teacher.model";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import Role from "@/enums/role";
import { TeacherStatus } from "@/enums";

const registerTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      fullName,
      email,
      password,
      phone,
      bio,
      experience,
      qualification,
      availability,
      profilePicture,
      documentUrl,
    } = req.body;

    const role = Role.TEACHER; // enforce teacher role

    const slug = await generateUniqueSlug({ model: User, text: fullName });

    // Create the User
    const user = await User.create({
      fullName,
      email,
      password,
      role,
      phone,
      slug,
    });

    // Create linked Teacher profile
    const teacher = await Teacher.create({
      userId: user.id,
      bio,
      experience,
      qualification,
      availability,
      profilePicture,
      documentUrl,
      status: TeacherStatus.PENDING,
    });

    const { password: _, ...userData } = user.get();

    new ApiResponse({
      status: 201,
      message: "Teacher registered successfully. Pending approval.",
      data: { user: userData, teacher },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default registerTeacherController;
