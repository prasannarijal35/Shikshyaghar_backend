import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { UserRole } from "@/models/user.model";
import generateUniqueSlug from "@/utils/slugify";

const createTeacherController = async (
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
      gender,
      birthYear,
      teachingExperience,
    } = req.body;

    const slug = await generateUniqueSlug({
      model: User,
      text: fullName,
    });

    const teacher = await User.create({
      role: "teacher" as UserRole,
      fullName,
      email,
      password,
      phone,
      gender,
      birthYear,
      teachingExperience,
      slug,
    });

    new ApiResponse({
      status: 201,
      message: "Teacher created successfully",
      data: teacher,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default createTeacherController;
