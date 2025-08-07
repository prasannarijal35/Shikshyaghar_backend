import { Request, Response } from "express";
import { TeacherSubject } from "@/models";
import { ApiResponse } from "@/utils";

const getById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return new ApiResponse({
        status: 400,
        message: "Assignment ID is required in the URL.",
      }).send(res);
    }

    const assignment = await TeacherSubject.findByPk(id, {
      include: [
        {
          association: "gradeSubject",
          include: ["grade", "subject"],
        },
        "teacher",
      ],
    });

    if (!assignment) {
      return new ApiResponse({
        status: 404,
        message: `Teacher assignment with ID ${id} not found.`,
      }).send(res);
    }

    return new ApiResponse({
      status: 200,
      message: "Teacher-subject assignment retrieved successfully.",
      data: assignment,
    }).send(res);
  } catch (error) {
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch teacher-subject assignment.",
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default getById;
