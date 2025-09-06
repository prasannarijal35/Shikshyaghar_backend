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
    const { id: teacherId } = req.params;
    const {
      fullName,
      email,
      password,
      address,
      bio,
      experience,
      availability,
      qualification,
      status,
    } = req.body;

    if (email)
      throw new ApiError({ status: 400, message: "Email cannot be changed" });

    const teacher = await Teacher.findByPk(teacherId, { include: [User] });
    if (!teacher || !teacher.user)
      throw new ApiError({ status: 404, message: "Teacher not found" });

    const userUpdates: Partial<typeof teacher.user> = {};
    if (fullName) {
      userUpdates.fullName = fullName;
      userUpdates.slug = await generateUniqueSlug({
        model: User,
        text: fullName,
        id: teacher.user.id,
      });
    }
    if (password) userUpdates.password = password;
    if (address) userUpdates.address = address;

    await teacher.user.update(userUpdates, { transaction });

    const teacherUpdates: Partial<typeof teacher> = {};
    if (bio !== undefined) teacherUpdates.bio = bio;
    if (experience !== undefined) teacherUpdates.experience = experience;
    if (availability !== undefined) teacherUpdates.availability = availability;
    if (qualification !== undefined)
      teacherUpdates.qualification = qualification;
    if (status !== undefined) teacherUpdates.status = status;

    await teacher.update(teacherUpdates, { transaction });
    await transaction.commit();

    new ApiResponse({
      status: 200,
      message: "Teacher updated successfully",
      data: { user: teacher.user, teacher },
    }).send(res);
  } catch (err) {
    await transaction.rollback();
    next(err);
  }
};

export default updateTeacherController;
