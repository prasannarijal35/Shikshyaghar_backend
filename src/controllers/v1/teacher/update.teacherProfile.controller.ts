import { Request, Response, NextFunction } from "express";
import { Teacher, User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { TeacherStatus } from "@/enums";
import sequelize from "@/config/db.config";
import generateFileURL from "@/middlewares/multer.middleware";

const updateTeacherProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const transaction = await sequelize.transaction();
  try {
    const user = req.user as User;
    if (!user) throw new ApiError({ status: 401, message: "Unauthorized" });

    let teacher = await Teacher.findOne({ where: { userId: user.id } });
    if (!teacher)
      teacher = await Teacher.create({ userId: user.id }, { transaction });

    const { bio, experience, availability, qualification } = req.body;

    const teacherUpdates: Partial<typeof teacher> = {};
    if (bio !== undefined) teacherUpdates.bio = bio;
    if (experience !== undefined) teacherUpdates.experience = experience;
    if (availability !== undefined) teacherUpdates.availability = availability;
    if (qualification !== undefined)
      teacherUpdates.qualification = qualification;

    if ((req.file as Express.Multer.File)?.filename) {
      teacherUpdates.documentUrl =
        generateFileURL((req.file as Express.Multer.File).filename) ||
        undefined;
    }

    teacherUpdates.status = TeacherStatus.PENDING;

    await teacher.update(teacherUpdates, { transaction });

    user.profileCompleted = true;
    await user.save({ transaction });

    await transaction.commit();

    new ApiResponse({
      status: 200,
      message: "Profile updated successfully. Waiting for admin approval.",
      data: { user, teacher },
    }).send(res);
  } catch (err) {
    await transaction.rollback();
    next(err);
  }
};

export default updateTeacherProfileController;
