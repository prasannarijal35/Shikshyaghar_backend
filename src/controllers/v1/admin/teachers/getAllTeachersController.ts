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
    const {
      page = "1",
      limit = "10",
      gender,
      experience,
      gradeId,
      subjectId,
    } = req.query;

    const pageNumber = parseInt(page as string, 10) || 1;
    const pageSize = parseInt(limit as string, 10) || 10;
    const offset = (pageNumber - 1) * pageSize;

    // Build filters for users
    const userWhere: any = { role: "teacher" };
    if (gender) userWhere.gender = gender;

    // Count total teachers with filters
    const total = await User.count({
      where: userWhere,
      include: [
        {
          model: Teacher,
          as: "teacher",
          where: experience ? { experience: { $gte: Number(experience) } } : undefined,
        },
      ],
    });

    // Fetch paginated teachers
    const teachers = await User.findAll({
      where: userWhere,
      attributes: ["id", "fullName", "email", "phone", "gender", "birthYear", "createdAt", "updatedAt"],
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
          where: experience ? { experience: { $gte: Number(experience) } } : undefined,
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
                          ...(gradeId ? { gradeId: Number(gradeId) } : {}),
                          ...(subjectId ? { subjectId: Number(subjectId) } : {}),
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
      limit: pageSize,
      offset,
    });

    // Format response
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

    return new ApiResponse({
      status: 200,
      message: "Teachers fetched successfully",
      data: {
        items: formattedTeachers,
        pagination: {
          total,
          page: pageNumber,
          limit: pageSize,
          totalPages: Math.ceil(total / pageSize),
        },
      },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getAllTeachersController;
