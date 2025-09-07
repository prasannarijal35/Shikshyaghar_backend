// controllers/v1/admin/getAllTeachersController.ts
import { Request, Response, NextFunction } from "express";
import {
  User,
  Teacher,
  TeacherSubject,
  GradeSubject,
  Subject,
  Grade,
} from "@/models";
import ApiResponse from "@/utils/apiResponse";

const getAllTeachersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const gender =
      typeof req.query.gender === "string" ? req.query.gender : undefined;
    const experience =
      typeof req.query.experience === "string"
        ? Number(req.query.experience)
        : undefined;
    const gradeId =
      typeof req.query.gradeId === "string"
        ? Number(req.query.gradeId)
        : undefined;
    const subjectId =
      typeof req.query.subjectId === "string"
        ? Number(req.query.subjectId)
        : undefined;

    const teachers = await User.findAll({
      where: {
        role: "teacher",
        ...(gender ? { gender } : {}),
      },
      attributes: [
        "id",
        "fullName",
        "email",
        "phone",
        "gender",
        "birthYear",
        "createdAt",
        "updatedAt",
      ],
      include: [
        {
          model: Teacher,
          as: "teacher",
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
          where: experience ? { experience: { $gte: experience } } : undefined,
          include: [
            {
              model: TeacherSubject,
              attributes: ["id"],
              include: [
                {
                  model: GradeSubject,
                  attributes: ["id", "gradeId", "subjectId"],
                  where:
                    gradeId || subjectId
                      ? {
                          ...(gradeId ? { gradeId } : {}),
                          ...(subjectId ? { subjectId } : {}),
                        }
                      : undefined,
                  include: [
                    { model: Subject, attributes: ["id", "name"] },
                    { model: Grade, attributes: ["id", "name"] },
                  ],
                },
              ],
            },
          ],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    // Flatten response
    const formattedTeachers = teachers.map((t: any) => {
      const teacherData = t.teacher ? t.teacher.toJSON() : {};
      return {
        id: t.id,
        fullName: t.fullName,
        email: t.email,
        phone: t.phone,
        gender: t.gender,
        birthYear: t.birthYear,
        createdAt: t.createdAt,
        updatedAt: t.updatedAt,
        ...teacherData,
      };
    });

    new ApiResponse({
      status: 200,
      message: "All teachers fetched successfully",
      data: formattedTeachers,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getAllTeachersController;
