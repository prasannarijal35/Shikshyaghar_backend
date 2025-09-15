import { Request, Response } from "express";
import { Op } from "sequelize";
import TeacherSubject from "@/models/TeacherSubject.model";
import Teacher from "@/models/Teacher.model";
import { User, GradeSubject, Grade, Subject } from "@/models";
import { ApiResponse } from "@/utils";

const getTeacherSubjectsDetailsByTeacherId = async (
  req: Request,
  res: Response
) => {
  try {
    const teacherId = parseInt(req.params.teacherId, 10);
    if (isNaN(teacherId)) {
      return new ApiResponse({
        status: 400,
        message: "Invalid teacherId",
        data: null,
      }).send(res);
    }

    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 10, 100);
    const offset = (page - 1) * limit;

    const { count, rows } = await TeacherSubject.findAndCountAll({
      where: { teacherId },
      include: [
        {
          model: Teacher,
          as: "teacher",
          include: [
            {
              model: User,
              as: "user",
            },
          ],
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
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    const assignments = rows.map((assignment) => {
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

      return {
        ...plain,
        formattedStartTime: formatTime(startDate),
        formattedEndTime: formatTime(endDate),
        status,
      };
    });

    return new ApiResponse({
      status: 200,
      message: `Assignments for teacherId ${teacherId} retrieved successfully.`,
      data: {
        items: assignments,
        pagination: {
          total: count,
          page,
          limit,
          totalPages: Math.ceil(count / limit),
        },
      },
    }).send(res);
  } catch (error: unknown) {
    console.error("Error fetching teacher-subject details:", error);

    return new ApiResponse({
      status: 500,
      message: "Failed to fetch teacher-subject details.",
      data: null,
      errors: error instanceof Error ? [error.message] : ["Unknown error"],
    }).send(res);
  }
};

export default getTeacherSubjectsDetailsByTeacherId;
