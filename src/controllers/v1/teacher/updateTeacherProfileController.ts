import { Request, Response, NextFunction } from "express";
import {
  User,
  Teacher,
  TeacherSubject,
  GradeSubject,
  Subject,
  Grade,
} from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { generateFileURL } from "@/middlewares/multer.middleware";

const updateTeacherProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const loggedInUser = (req as any).user;

    if (!loggedInUser) {
      return next(new ApiError({ status: 401, message: "Unauthorized" }));
    }

    const teacher = await Teacher.findOne({ where: { userId: loggedInUser.id } });
    if (!teacher)
      return next(new ApiError({ status: 404, message: "Teacher not found" }));

    const {
      fullName,
      phone,
      bio,
      address,
      availability,
      qualification,
      experience,
    } = req.body;

    const profilePicture =
      req.files && (req.files as any).profilePicture
        ? generateFileURL((req.files as any).profilePicture[0].filename)
        : teacher.profilePicture;

    const documentUrl =
      req.files && (req.files as any).document
        ? generateFileURL((req.files as any).document[0].filename)
        : teacher.documentUrl;

    const expValue =
      experience && !isNaN(Number(experience)) && Number(experience) >= 0
        ? Number(experience)
        : teacher.experience;

    await User.update(
      {
        fullName: fullName ?? loggedInUser.fullName,
        phone: phone ?? loggedInUser.phone,
        address: address ?? loggedInUser.address,
      },
      { where: { id: loggedInUser.id } }
    );

    await teacher.update({
      bio,
      availability,
      qualification,
      profilePicture,
      documentUrl,
      experience: expValue,
    });

    const updatedTeacher = await Teacher.findOne({
      where: { userId: loggedInUser.id },
      attributes: [
        "id",
        "bio",
        "experience",
        "availability",
        "qualification",
        "profilePicture",
        "documentUrl",
        "status",
        "createdAt",
        "updatedAt",
      ],
      include: [
        {
          model: TeacherSubject,
          as: "teacherSubjects",
          attributes: ["id", "price"],
          include: [
            {
              model: GradeSubject,
              as: "gradeSubject",
              attributes: ["id"],
              include: [
                { model: Subject, attributes: ["id", "name"] },
                { model: Grade, attributes: ["id", "name"] },
              ],
            },
          ],
        },
      ],
    });

    const subjects = updatedTeacher?.teacherSubjects?.map((ts) => ({
      id: ts.id,
      grade: ts.gradeSubject?.grade?.name || "",
      subject: ts.gradeSubject?.subject?.name || "",
      price: ts.price,
    }));

    const response = {
      id: loggedInUser.id,
      fullName: fullName ?? loggedInUser.fullName,
      email: loggedInUser.email,
      phone: phone ?? loggedInUser.phone,
      role: loggedInUser.role,
      teacher: {
        id: teacher.id,
        userId: loggedInUser.id,
        bio,
        experience: expValue,
        availability,
        qualification,
        profilePicture,
        documentUrl,
        status: teacher.status,
        createdAt: teacher.createdAt,
        updatedAt: teacher.updatedAt,
        subjects,
      },
    };

    new ApiResponse({
      status: 200,
      message: "Profile updated successfully",
      data: response,
    }).send(res);
  } catch (error) {
    console.error("Error updating teacher profile:", error);
    next(error);
  }
};

export default updateTeacherProfileController;
