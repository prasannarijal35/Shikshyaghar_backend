import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import sequelize from "@/config/db.config";

const updateTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const transaction = await sequelize.transaction();
  try {
    const { teacherId } = req.params;
    const {
      fullName,
      email, // will be blocked
      password,
      address,
      bio,
      experience,
      availability,
    } = req.body;

    // Block email update
    if (email) {
      throw new ApiError({
        status: 400,
        message: "Email cannot be changed",
      });
    }

    // Check if teacher exists
    const teacher = await Teacher.findByPk(teacherId, { include: [User] });
    if (!teacher || !teacher.user) {
      throw new ApiError({
        status: 404,
        message: "Teacher not found",
      });
    }

    // Prepare user updates
    const userUpdates: Partial<typeof teacher.user> = {};
    if (fullName) {
      userUpdates.fullName = fullName;
      // Update slug if fullName changes
      userUpdates.slug = await generateUniqueSlug({
        model: User,
        text: fullName,
        id: teacher.user.id,
      });
    }
    if (password) userUpdates.password = password; // hashed automatically
    if (address) userUpdates.address = address;

    // Update User
    await teacher.user.update(userUpdates, { transaction });

    // Prepare teacher updates
    const teacherUpdates: Partial<typeof teacher> = {};
    if (bio !== undefined) teacherUpdates.bio = bio;
    if (experience !== undefined) teacherUpdates.experience = experience;
    if (availability !== undefined) teacherUpdates.availability = availability;

    await teacher.update(teacherUpdates, { transaction });

    await transaction.commit();

    new ApiResponse({
      status: 200,
      message: "Teacher updated successfully",
      data: { user: teacher.user, teacher },
    }).send(res);
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

export default updateTeacherController;
