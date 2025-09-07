import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import sequelize from "@/config/db.config";
import { generateFileURL } from "@/middlewares/multer.middleware";
import { TeacherStatus } from "@/enums";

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
      password,
      address,
      bio,
      experience,
      availability,
      qualification,
      status,
    } = req.body;

    const teacher = await Teacher.findByPk(teacherId, { include: [User] });
    if (!teacher || !teacher.user) {
      throw new ApiError({ status: 404, message: "Teacher not found" });
    }

    // Handle uploaded files
    const files = req.files as {
      profilePicture?: Express.Multer.File[];
      document?: Express.Multer.File[];
    };

    // Require both files if trying to update them
    if (
      (files?.profilePicture?.[0] && !files?.document?.[0]) ||
      (!files?.profilePicture?.[0] && files?.document?.[0])
    ) {
      throw new ApiError({
        status: 400,
        message: "Both profile picture and document must be provided together",
      });
    }

    const profilePictureURL = files?.profilePicture?.[0]
      ? generateFileURL(files.profilePicture[0].filename)
      : undefined;

    const documentURL = files?.document?.[0]
      ? generateFileURL(files.document[0].filename)
      : undefined;

    // Update User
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

    // Update Teacher
    const teacherUpdates: Partial<typeof teacher> = {};
    if (bio !== undefined) teacherUpdates.bio = bio;
    if (experience !== undefined) teacherUpdates.experience = experience;
    if (availability !== undefined) teacherUpdates.availability = availability;
    if (qualification !== undefined)
      teacherUpdates.qualification = qualification;
    if (status !== undefined) teacherUpdates.status = status;
    if (profilePictureURL) teacherUpdates.profilePicture = profilePictureURL;
    if (documentURL) teacherUpdates.documentUrl = documentURL;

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
