// src/controllers/teacherSubjectController.ts
import { Request, Response } from "express";
import {
  TeacherSubject,
  Teacher,
  User,
  GradeSubject,
  Grade,
  Subject,
} from "@/models";
import { ApiResponse } from "@/utils";

// GET /teacher-assignments
const getAllTeacherSubjects = async (_req: Request, res: Response) => {
  try {
    const assignments = await TeacherSubject.findAll({
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: Teacher,
          as: "teacher",
          attributes: ["id"], // Only include teacher id
          include: [
            {
              model: User,
              as: "user",
              attributes: ["id", "fullName"], // Only include fullName
            },
          ],
        },
        {
          model: GradeSubject,
          as: "gradeSubject",
          attributes: ["id", "gradeId", "subjectId", "price"],
          include: [
            { model: Grade, as: "grade", attributes: ["id", "name"] },
            { model: Subject, as: "subject", attributes: ["id", "name"] },
          ],
        },
      ],
    });

    return new ApiResponse({
      status: 200,
      message: "Teacher-subject assignments retrieved successfully.",
      data: assignments,
    }).send(res);
  } catch (error) {
    console.error("Error fetching teacher-subject assignments:", error);
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch teacher-subject assignments.",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default getAllTeacherSubjects;
