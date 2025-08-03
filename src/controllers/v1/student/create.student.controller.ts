import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { UserRole } from "@/models/user.model";
import generateUniqueSlug from "@/utils/slugify";

const createStudentController = async (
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
      currentlyStudying,
    } = req.body;

    const slug = await generateUniqueSlug({
      model: User,
      text: fullName,
    });

    const student = await User.create({
      role: "student" as UserRole,
      fullName,
      email,
      password,
      phone,
      gender,
      birthYear,
      currentlyStudying,
      slug,
    });

    new ApiResponse({
      status: 201,
      message: "Student created successfully",
      data: student,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default createStudentController;
