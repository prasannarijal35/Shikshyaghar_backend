import { Request, Response, NextFunction } from "express";
import { User, Student, Grade } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import Role from "@/enums/role";
import generateUniqueSlug from "@/utils/slugify";
import sequelize from "@/config/db.config";
import { validationResult } from "express-validator";

const createStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Validate request body with express-validator
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ status: 400, errors: errors.array() });
  }

  const { fullName, email, password, address, educationLevel, bio, gradeId } =
    req.body;

  const transaction = await sequelize.transaction();

  try {
    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new ApiError({ status: 400, message: "Email already exists" });
    }

    // Check if grade exists
    const grade = await Grade.findByPk(gradeId);
    if (!grade) {
      throw new ApiError({ status: 400, message: "Invalid gradeId" });
    }

    // Generate unique slug for user
    const slug = await generateUniqueSlug({
      model: User,
      text: fullName,
    });

    // Create User with role 'student'
    const user = await User.create(
      {
        fullName,
        email,
        password, // hashed automatically by model hook
        role: Role.STUDENT,
        address,
        slug,
      },
      { transaction }
    );

    // Create Student linked to the user
    const student = await Student.create(
      {
        userId: user.id,
        educationLevel,
        bio,
        gradeId,
      },
      { transaction }
    );

    await transaction.commit();

    new ApiResponse({
      status: 201,
      message: "Student created successfully",
      data: { user, student },
    }).send(res);
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

export default createStudentController;
