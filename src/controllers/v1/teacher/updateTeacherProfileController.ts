// controllers/v1/teacher/updateTeacherProfileController.ts
import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { generateFileURL } from "@/middlewares/multer.middleware";

const updateTeacherProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const loggedInUser = (req as any).user; // from authMiddleware

    if (!loggedInUser) {
      return next(new ApiError({ status: 401, message: "Unauthorized" }));
    }

    // Find the teacher record
    const teacher = await Teacher.findOne({ where: { userId: loggedInUser.id } });
    if (!teacher) {
      return next(new ApiError({ status: 404, message: "Teacher not found" }));
    }

    // Restrict access: only the logged-in teacher can update
    if (teacher.userId !== loggedInUser.id) {
      return next(
        new ApiError({
          status: 403,
          message: "Forbidden: You can only update your own profile",
        })
      );
    }

    // Extract data from request body
    const {
      fullName,
      phone,
      bio,
      address,
      availability,
      qualification,
    } = req.body;

    // Update profile picture or document if uploaded
    const profilePicture =
      req.files && (req.files as any).profilePicture
        ? generateFileURL((req.files as any).profilePicture[0].filename)
        : teacher.profilePicture;

    const documentUrl =
      req.files && (req.files as any).document
        ? generateFileURL((req.files as any).document[0].filename)
        : teacher.documentUrl;

    // Update User fields
    await User.update(
      {
        fullName: fullName ?? loggedInUser.fullName,
        phone: phone ?? loggedInUser.phone,
        address: address ?? loggedInUser.address,
      },
      { where: { id: loggedInUser.id } }
    );

    // Update Teacher fields
    await teacher.update({
      bio: bio ?? teacher.bio,
      availability: availability ?? teacher.availability,
      qualification: qualification ?? teacher.qualification,
      profilePicture,
      documentUrl,
    });

    // Fetch updated data to send
    const updatedTeacher = await User.findOne({
      where: { id: loggedInUser.id, role: "teacher" },
      attributes: { exclude: ["password"] },
      include: [
        {
          model: Teacher,
          as: "teacher",
        },
      ],
    });

    new ApiResponse({
      status: 200,
      message: "Profile updated successfully",
      data: updatedTeacher,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default updateTeacherProfileController;
