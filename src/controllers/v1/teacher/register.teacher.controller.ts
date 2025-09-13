import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import Role from "@/enums/role";
import sequelize from "@/config/db.config";
import { generateFileURL } from "@/middlewares/multer.middleware";
import { TeacherStatus } from "@/enums";

const registerTeacherController = async (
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
      phone,
      gender,
      birthYear,
      address,
      bio,
      experience,
      availability,
      qualification,
      role,
    } = req.body;

    // Validation
    if (!fullName || !email || !password) {
      throw new ApiError({
        status: 400,
        message: "fullName, email, and password are required",
      });
    }

    if (role !== Role.TEACHER) {
      throw new ApiError({ status: 400, message: "Role must be 'teacher'" });
    }

    // Generate unique slug
    const slug = await generateUniqueSlug({ model: User, text: fullName });

    // Handle uploaded files
    const files = req.files as {
      profilePicture?: Express.Multer.File[];
      document?: Express.Multer.File[];
    };

    // Ensure both files are uploaded
    if (!files?.profilePicture?.[0] || !files?.document?.[0]) {
      throw new ApiError({
        status: 400,
        message: "Both profile picture and document are required",
      });
    }

    const profilePictureURL = generateFileURL(
      files.profilePicture[0].filename
    )!;
    const documentURL = generateFileURL(files.document[0].filename)!;

    // Create User
    const user = await User.create(
      {
        fullName,
        email,
        password,
        role: Role.TEACHER,
        phone: phone ? String(phone) : undefined,
        gender,
        birthYear: birthYear ? Number(birthYear) : undefined,
        address,
        slug,
      },
      { transaction }
    );

    // Create Teacher
    const teacher = await Teacher.create(
      {
        userId: user.id,
        bio,
        experience: experience !== undefined ? Number(experience) : 0,
        availability,
        qualification,
        profilePicture: profilePictureURL,
        documentUrl: documentURL,
        status: TeacherStatus.PENDING,
      },
      { transaction }
    );

    await transaction.commit();

    const { password: _, ...userData } = user.get();

    new ApiResponse({
      status: 201,
      message: "Teacher registered successfully. Waiting for admin approval.",
      data: { user: userData, teacher },
    }).send(res);
  } catch (err) {
    await transaction.rollback();
    next(err);
  }
};

export default registerTeacherController;
