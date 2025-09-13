// controllers/v1/teacher/updateMyProfileController.ts
import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { generateFileURL } from "@/middlewares/multer.middleware";

const updateMyProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.id;
    if (!userId) throw new ApiError({ status: 401, message: "Unauthorized" });

    const {
      fullName,
      phone,
      gender,
      birthYear,
      address,
      bio,
      experience,
      availability,
      qualification,
    } = req.body;

    const user = await User.findByPk(userId, {
      include: [{ model: Teacher, as: "teacher" }],
    });
    if (!user)
      throw new ApiError({ status: 404, message: "Teacher not found" });

    // Handle file uploads if provided
    const files = req.files as {
      profilePicture?: Express.Multer.File[];
      document?: Express.Multer.File[];
    };

    const profilePictureURL = files?.profilePicture?.[0]
      ? generateFileURL(files.profilePicture[0].filename)!
      : user.teacher?.profilePicture;
    const documentURL = files?.document?.[0]
      ? generateFileURL(files.document[0].filename)!
      : user.teacher?.documentUrl;

    // Update user
    await user.update({ fullName, phone, gender, birthYear, address });

    // Update teacher
    if (user.teacher) {
      await user.teacher.update({
        bio,
        experience,
        availability,
        qualification,
        profilePicture: profilePictureURL,
        documentUrl: documentURL,
      });
    }

    new ApiResponse({
      status: 200,
      message: "Profile updated successfully",
      data: { user, teacher: user.teacher },
    }).send(res);
  } catch (err) {
    next(err);
  }
};

export default updateMyProfileController;
