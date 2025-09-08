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

    const assignments = await TeacherSubject.findAll({
      where: { teacherId },
      order: [["createdAt", "DESC"]],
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
          attributes: ["id", "price"],
          include: [
            { model: Grade, as: "grade", attributes: ["id", "name"] },
            { model: Subject, as: "subject", attributes: ["id", "name"] },
          ],
        },
      ],
    });

    const formattedAssignments = assignments.map((a) => ({
      teacherSubjectId: a.id,
      teacherId: a.teacherId,
      teacherName: a.teacher.user.fullName,
      teacherEmail: a.teacher.user.email,
      gradeSubjectId: a.gradeSubjectId,
      price: a.price,
      startTime: a.startTime,
      duration: a.duration,
      meetinglink: a.meetinglink,
      description: a.description,
      grade: a.gradeSubject.grade.name,
      subject: a.gradeSubject.subject.name,
    }));

    return new ApiResponse({
      status: 200,
      message: `Assignments with grade and subject details for teacherId ${teacherId} retrieved successfully.`,
      data: formattedAssignments,
    }).send(res);
  } catch (error) {
    console.error("Error fetching teacher-subject details:", error);
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch teacher-subject details.",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default getTeacherSubjectsDetailsByTeacherId;
