// src/controllers/teacherSubjectController.ts
import { Request, Response } from "express";
import { TeacherSubject, Teacher, User, GradeSubject } from "@/models";
import { ApiResponse } from "@/utils";

// GET /teacher-assignments/:id
const getTeacherSubjectById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const assignment = await TeacherSubject.findByPk(id, {
      include: [
        {
          model: Teacher,
          as: "teacher",
          include: [
            {
              model: User,
              as: "user",
              attributes: ["id", "fullName", "email", "role", "slug"],
            },
          ],
        },
        {
          model: GradeSubject,
          as: "gradeSubject",
          attributes: ["id", "gradeId", "subjectId", "price"],
        },
      ],
    });

    if (!assignment) {
      return new ApiResponse({
        status: 404,
        message: "Teacher-subject assignment not found",
        data: null,
      }).send(res);
    }

    return new ApiResponse({
      status: 200,
      message: "Teacher-subject assignment retrieved successfully",
      data: assignment,
    }).send(res);
  } catch (error) {
    console.error("Error fetching teacher-subject assignment:", error);
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch teacher-subject assignment",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default getTeacherSubjectById;
