import { Request, Response } from "express";
import TeacherSubject from "@/models/TeacherSubject.model";
import { Teacher, User, GradeSubject, Grade, Subject } from "@/models";
import { ApiResponse } from "@/utils";

const getTeacherSubjectById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return new ApiResponse({
        status: 400,
        message: "Invalid assignment ID",
        data: null,
      }).send(res);
    }

    const assignment = await TeacherSubject.findByPk(id, {
      include: [
        {
          model: Teacher,
          as: "teacher",
          include: [{ model: User, as: "user" }],
        },
        {
          model: GradeSubject,
          as: "gradeSubject",
          include: [
            { model: Grade, as: "grade" },
            { model: Subject, as: "subject" },
          ],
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

    const plain = assignment.get({ plain: true });

    const [h, m, s = 0] = plain.startTime.split(":").map(Number);
    const startDate = new Date();
    startDate.setHours(h, m, s, 0);

    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + plain.duration);

    const formatTime = (d: Date) => d.toTimeString().split(" ")[0];

    const now = new Date();
    let status: "upcoming" | "live" | "completed";
    if (now < startDate) status = "upcoming";
    else if (now >= startDate && now <= endDate) status = "live";
    else status = "completed";

    return new ApiResponse({
      status: 200,
      message: "Teacher-subject assignment retrieved successfully",
      data: {
        ...plain,
        formattedStartTime: formatTime(startDate),
        formattedEndTime: formatTime(endDate),
        status,
      },
    }).send(res);
  } catch (error) {
    console.error("Error fetching teacher-subject assignment:", error);
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch teacher-subject assignment",
      data: null,
      errors: error instanceof Error ? [error.message] : ["Unknown error"],
    }).send(res);
  }
};

export default getTeacherSubjectById;
