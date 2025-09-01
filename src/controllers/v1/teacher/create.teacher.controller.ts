import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import Role from "@/enums/role";
import generateUniqueSlug from "@/utils/slugify";
import sequelize from "@/config/db.config";

const createTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const transaction = await sequelize.transaction();
  try {
    const {
      fullName,
      email,
      password,
      address,
      bio,
      experience,
      availability,
    } = req.body;

    // Basic validation
    if (!fullName || !email || !password) {
      throw new ApiError({
        status: 400,
        message: "fullName, email, and password are required",
      });
    }

    // Generate unique slug
    const slug = await generateUniqueSlug({
      model: User,
      text: fullName,
    });

    // Create User (password hashing handled by model hook)
    const user = await User.create(
      {
        fullName,
        email,
        password,
        role: Role.TEACHER,
        address,
        slug,
      },
      { transaction }
    );

    // Create Teacher linked to the User
    const teacher = await Teacher.create(
      {
        userId: user.id,
        bio,
        experience,
        availability,
      },
      { transaction }
    );

    await transaction.commit();

    new ApiResponse({
      status: 201,
      message: "Teacher created successfully",
      data: { user, teacher },
    }).send(res);
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

export default createTeacherController;
