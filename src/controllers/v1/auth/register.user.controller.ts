import { Request, Response, NextFunction } from "express";
import { User, Teacher, Student } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import Role from "@/enums/role";
import jwt from "jsonwebtoken";

const registerUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      fullName,
      email,
      password,
      role,
      phone,
      gender,
      birthYear,
      teachingExperience,
      currentlyStudying,
      availability,
      address,
    } = req.body;

    if (![Role.STUDENT, Role.TEACHER].includes(role)) {
      throw new ApiError({ status: 400, message: "Invalid role" });
    }

    // Generate unique slug
    const slug = await generateUniqueSlug({ model: User, text: fullName });

    // Create user
    const user = await User.create({
      fullName,
      email,
      password,
      role,
      phone: phone ? Number(phone) : undefined,
      gender,
      birthYear: birthYear ? Number(birthYear) : undefined,
      address,
      slug,
    });

    // Create Teacher or Student record
    if (role === Role.TEACHER) {
      await Teacher.create({
        userId: user.id,
        experience: teachingExperience ? Number(teachingExperience) : 0,
        availability: availability || "Not specified",
      });
    } else if (role === Role.STUDENT) {
      await Student.create({
        userId: user.id,
        educationLevel: currentlyStudying || "other",
      });
    }

    // Generate JWT
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) throw new Error("JWT_SECRET is not defined");

    const token = jwt.sign({ userId: user.id, role: user.role }, jwtSecret, {
      algorithm: "HS256",
      issuer: "Prasanna",
      expiresIn: "1h",
    });

    const { password: _, ...userData } = user.get();

    new ApiResponse({
      status: 201,
      message: "User created successfully",
      data: { token, user: userData },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default registerUserController;
