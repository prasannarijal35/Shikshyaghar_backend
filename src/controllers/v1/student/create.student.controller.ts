import { Request, Response, NextFunction } from "express";
import { User, Student } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import Role from "@/enums/role";
import generateUniqueSlug from "@/utils/slugify";

const createStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { fullName, email, password, address, educationLevel, bio, gradeId } =
      req.body;

    // Generate unique slug for user
    const slug = await generateUniqueSlug({
      model: User,
      text: fullName,
    });

    // Create User with role 'student'
    const user = await User.create({
      fullName,
      email,
      password,
      role: Role.STUDENT,
      address,
      slug,
    });

    // Create Student linked to the user
    const student = await Student.create({
      userId: user.id,
      educationLevel,
      bio,
      gradeId,
    });

    // Combine user and student info in response
    const result = {
      user,
      student,
    };

    new ApiResponse({
      status: 201,
      message: "Student created successfully",
      data: result,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default createStudentController;
