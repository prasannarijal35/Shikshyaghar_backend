import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import Role from "@/enums/role";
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
      address,
      bio,
      experience,
      rate,
      availability,
    } = req.body;

    // Generate unique slug for user
    const slug = await generateUniqueSlug({
      model: User,
      text: fullName,
    });

    // Create User with role 'teacher'
    const user = await User.create({
      fullName,
      email,
      password,
      role: Role.TEACHER,
      address,
      slug,
    });

    // Create Teacher linked to the user
    const teacher = await Teacher.create({
      userId: user.id,
      bio,
      experience,
      rate,
      availability,
    });

    // Combine user and teacher info in response
    const result = {
      user,
      teacher,
    };

    new ApiResponse({
      status: 201,
      message: "Teacher created successfully",
      data: result,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default createTeacherController;
