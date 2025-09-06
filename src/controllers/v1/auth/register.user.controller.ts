import { Request, Response, NextFunction } from "express";
import { User } from "@/models/User.model";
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
    const { fullName, email, password, role, phone } = req.body;

    if (![Role.STUDENT, Role.TEACHER].includes(role)) {
      throw new ApiError({ status: 400, message: "Invalid role" });
    }

    const slug = await generateUniqueSlug({ model: User, text: fullName });

    const user = await User.create({
      fullName,
      email,
      password,
      role,
      phone: phone ? Number(phone) : undefined,
      slug,
      profileCompleted: false,
    });

    const { password: _, ...userData } = user.get();

    new ApiResponse({
      status: 201,
      message: "User created successfully. Please complete your profile.",
      data: { user: userData },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default registerUserController;
