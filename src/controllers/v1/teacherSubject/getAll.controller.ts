import { Request, Response } from "express";
import { TeacherSubject, GradeSubject, Grade, Subject } from "@/models";
import { ApiResponse } from "@/utils";

// GET /teacher-assignments
const getAll = async (_req: Request, res: Response) => {
  try {
    const assignments = await TeacherSubject.findAll({
      order: [["createdAt", "DESC"]],
      include: [
        "teacher",
        {
          model: GradeSubject,
          include: [
            { model: Grade, as: "grade" },
            { model: Subject, as: "subject" },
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
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch teacher-subject assignments.",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default getAll;
