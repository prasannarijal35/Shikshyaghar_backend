// controllers/v1/teacher/getTeacherProfileByIdController.ts
import { Request, Response, NextFunction } from "express";
import { Teacher, User, TeacherSubject, GradeSubject, Subject, Grade } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getTeacherProfileByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const loggedInUser = (req as any).user; // from authMiddleware

    if (!loggedInUser) {
      return next(new ApiError({ status: 401, message: "Unauthorized" }));
    }

    // Fetch the teacher record linked to the logged-in user
    const teacher = await Teacher.findOne({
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

    if (!teacher) {
      return next(new ApiError({ status: 404, message: "Teacher not found" }));
    }

    // Map teacherSubjects to frontend format
    const subjects = teacher.teacherSubjects?.map((ts) => ({
      id: ts.id,
      grade: ts.gradeSubject?.grade?.name || "",
      subject: ts.gradeSubject?.subject?.name || "",
      price: ts.price,
    }));

    // Build final teacher object
    const teacherProfile = {
      id: loggedInUser.id,
      fullName: loggedInUser.fullName,
      email: loggedInUser.email,
      phone: loggedInUser.phone,
      gender: loggedInUser.gender,
      birthYear: loggedInUser.birthYear,
      address: loggedInUser.address,
      role: loggedInUser.role,
      slug: loggedInUser.slug,
      createdAt: loggedInUser.createdAt,
      updatedAt: loggedInUser.updatedAt,
      bio: teacher.bio,
      experience: teacher.experience,
      availability: teacher.availability,
      qualification: teacher.qualification,
      profilePicture: teacher.profilePicture,
      documentUrl: teacher.documentUrl,
      status: teacher.status,
      subjects,
    };

    new ApiResponse({
      status: 200,
      message: "Teacher fetched successfully",
      data: teacherProfile,
    }).send(res);
  } catch (error) {
    console.error("Error fetching teacher profile:", error);
    next(error);
  }
};

export default getTeacherProfileByIdController;
