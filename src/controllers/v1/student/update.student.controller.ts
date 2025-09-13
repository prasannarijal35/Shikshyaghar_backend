import { Request, Response, NextFunction } from "express";
import { User, Student } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import sequelize from "@/config/db.config";
import { generateFileURL } from "@/middlewares/multer.middleware";

const updateStudentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const transaction = await sequelize.transaction();
  try {
    const { studentId } = req.params;
    const {
      fullName,
      email,
      password,
      confirmPassword,
      address,
      educationLevel,
      bio,
      gradeId,
    } = req.body;

    // Block email update
    if (email) {
      throw new ApiError({
        status: 400,
        message: "Email cannot be changed",
      });
    }

    // Validate confirmPassword if password is being updated
    if (password && password !== confirmPassword) {
      throw new ApiError({
        status: 400,
        message: "Passwords do not match",
      });
    }

    // Check if student exists
    const student = await Student.findByPk(studentId, { include: [User] });
    if (!student || !student.user) {
      throw new ApiError({
        status: 404,
        message: "Student not found",
      });
    }

    // Handle uploaded profile picture
    const files = req.files as { profilePicture?: Express.Multer.File[] };
    let profilePictureURL;
    if (files?.profilePicture?.[0]) {
      profilePictureURL = generateFileURL(files.profilePicture[0].filename);
    }

    // Prepare user updates
    const userUpdates: Partial<typeof student.user> = {};
    if (fullName) {
      userUpdates.fullName = fullName;
      userUpdates.slug = await generateUniqueSlug({
        model: User,
        text: fullName,
        id: student.user.id,
      });
    }
    if (password) userUpdates.password = password; // hashed automatically
    if (address) userUpdates.address = address;

    await student.user.update(userUpdates, { transaction });

    // Prepare student updates
    const studentUpdates: Partial<typeof student> = {};
    if (educationLevel !== undefined)
      studentUpdates.educationLevel = educationLevel;
    if (bio !== undefined) studentUpdates.bio = bio;
    if (profilePictureURL) studentUpdates.profilePicture = profilePictureURL;

    if (gradeId !== undefined) {
      const gradeNum = Number(gradeId);
      if (isNaN(gradeNum) || gradeNum < 1) {
        throw new ApiError({
          status: 400,
          message: "Grade ID must be a positive number",
        });
      }
      studentUpdates.gradeId = gradeNum;
    }

    await student.update(studentUpdates, { transaction });

    await transaction.commit();

    new ApiResponse({
      status: 200,
      message: "Student updated successfully",
      data: { user: student.user, student },
    }).send(res);
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

export default updateStudentController;
