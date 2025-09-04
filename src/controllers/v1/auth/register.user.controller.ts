import { Request, Response, NextFunction } from "express";
import { User, Teacher, Student } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import Role from "@/enums/role";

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

    const slug = await generateUniqueSlug({ model: User, text: fullName });

    const parseNumberField = (value: any): number | undefined => {
      if (value === undefined || value === "" || value === null)
        return undefined;
      const num = Number(value);
      return isNaN(num) ? undefined : num;
    };

    const user = await User.create({
      fullName,
      email,
      password,
      role,
      phone: parseNumberField(phone),
      gender: gender || undefined,
      birthYear: parseNumberField(birthYear),
      address: address || undefined,
      slug,
    });

    if (role === Role.TEACHER) {
      await Teacher.create({
        userId: user.id,
        experience: parseNumberField(teachingExperience) || 0,
        availability: availability || "Not specified",
      });
    } else if (role === Role.STUDENT) {
      await Student.create({
        userId: user.id,
        educationLevel: currentlyStudying || "other",
      });
    }

    const { password: _, ...userData } = user.get();

    new ApiResponse({
      status: 201,
      message: "User created successfully",
      data: { user: userData },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default registerUserController;
