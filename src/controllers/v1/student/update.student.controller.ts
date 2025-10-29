import { Request, Response, NextFunction } from "express";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import Student from "@/models/Student.model";
import { uploadPath } from "@/middlewares/multer.middleware";

const updateMyStudentProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;
    const student = user.student;
    console.log("User object:", user);
    console.log("Student relation:", user.student);

    if (!student) {
      return next(
        new ApiError({ status: 404, message: "Student profile not found" })
      );
    }

    const birthYear = parseInt(req.body.birthYear, 10);
    const gradeId = parseInt(req.body.gradeId, 10);

    const userUpdateData = {
      fullName: req.body.fullName,
      phone: req.body.phone,
      gender: req.body.gender,
      birthYear: isNaN(birthYear) ? undefined : birthYear,
      address: req.body.address,
    };

    interface StudentUpdateData {
      educationLevel?: string;
      bio?: string;
      gradeId?: number;
      profilePicture?: string;
    }

    const studentUpdateData: StudentUpdateData = {
      educationLevel: req.body.educationLevel,
      bio: req.body.bio,
      gradeId: isNaN(gradeId) ? undefined : gradeId,
    };

    if (req.file) {
      // 🚨 FIX: Construct the relative path using the uploaded file's filename
      const relativePath = `${uploadPath}/${req.file.filename}`;
      studentUpdateData.profilePicture = relativePath;
    }

    await Promise.all([
      user.update(userUpdateData),
      student.update(studentUpdateData),
    ]);

    const updatedUser = await user.reload({
      include: [
        {
          model: Student,
          as: "student",
        },
      ],
    });

    return new ApiResponse({
      status: 200,
      message: "Profile updated successfully",
      data: updatedUser,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default updateMyStudentProfileController;
