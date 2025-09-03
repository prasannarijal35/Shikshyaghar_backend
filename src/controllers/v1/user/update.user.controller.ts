import { Request, Response, NextFunction } from "express";
import { User, Student, Teacher } from "@/models";
import bcrypt from "bcrypt";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const updateUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [Student, Teacher],
    });
    if (!user) {
      throw new ApiError({ status: 404, message: "User not found" });
    }

    // Only allow updating certain user fields
    const allowedUserFields = [
      "role",
      "fullName",
      "email",
      "password",
      "address",
    ];
    const updates: Partial<typeof req.body> = {};

    for (const field of allowedUserFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    // Hash password if updated
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    await user.update(updates);

    // Update Student fields if user has a student profile
    if (user.student) {
      const allowedStudentFields = ["educationLevel", "bio", "gradeId"];
      const studentUpdates: Partial<typeof req.body> = {};
      for (const field of allowedStudentFields) {
        if (req.body[field] !== undefined)
          studentUpdates[field] = req.body[field];
      }
      if (Object.keys(studentUpdates).length > 0) {
        await user.student.update(studentUpdates);
      }
    }

    // Update Teacher fields if user has a teacher profile
    if (user.teacher) {
      const allowedTeacherFields = ["bio", "experience", "availability"];
      const teacherUpdates: Partial<typeof req.body> = {};
      for (const field of allowedTeacherFields) {
        if (req.body[field] !== undefined)
          teacherUpdates[field] = req.body[field];
      }
      if (Object.keys(teacherUpdates).length > 0) {
        await user.teacher.update(teacherUpdates);
      }
    }

    // Fetch updated user including relations
    const updatedUser = await User.findByPk(req.params.id, {
      attributes: { exclude: ["password"] },
      include: [
        { model: Student, attributes: ["educationLevel", "bio", "gradeId"] },
        { model: Teacher, attributes: ["bio", "experience", "availability"] },
      ],
    });

    new ApiResponse({
      status: 200,
      message: "User updated successfully",
      data: updatedUser,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default updateUserController;
