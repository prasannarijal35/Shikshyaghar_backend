import { Request, Response, NextFunction } from "express";
import { Teacher, User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { TeacherStatus } from "@/enums";
import sequelize from "@/config/db.config";
import { generateFileURL } from "@/middlewares/multer.middleware";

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
    if (!teacher) {
      teacher = await Teacher.create({ userId: user.id }, { transaction });
    }

    const { bio, experience, availability, qualification } = req.body;

    const teacherUpdates: Partial<typeof teacher> = {};
    if (bio !== undefined) teacherUpdates.bio = bio.trim();
    if (experience !== undefined)
      teacherUpdates.experience = Number(experience);
    if (availability !== undefined)
      teacherUpdates.availability = availability.trim();
    if (qualification !== undefined)
      teacherUpdates.qualification = qualification.trim();

    // Handle uploaded files
    const files = req.files as {
      profilePicture?: Express.Multer.File[];
      document?: Express.Multer.File[];
    };

    // Require both files if either is provided
    if (
      (files?.profilePicture?.[0] && !files?.document?.[0]) ||
      (!files?.profilePicture?.[0] && files?.document?.[0])
    ) {
      throw new ApiError({
        status: 400,
        message: "Both profile picture and document must be provided together",
      });
    }

    if (files?.profilePicture?.[0]) {
      teacherUpdates.profilePicture =
        generateFileURL(files.profilePicture[0].filename) || undefined;
    }
    if (files?.document?.[0]) {
      teacherUpdates.documentUrl =
        generateFileURL(files.document[0].filename) || undefined;
    }

    // Only set status to PENDING if newly created or status is null
    if (!teacher.status) teacherUpdates.status = TeacherStatus.PENDING;

    await teacher.update(teacherUpdates, { transaction });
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
