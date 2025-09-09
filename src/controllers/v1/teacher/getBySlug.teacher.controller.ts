// controllers/v1/teacher/getTeacherBySlugController.ts
import { Request, Response, NextFunction } from "express";
import {
  User,
  Teacher,
  TeacherSubject,
  GradeSubject,
  Grade,
  Subject,
} from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getTeacherBySlugController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { slug } = req.params;

    const t = await User.findOne({
      where: { slug, role: "teacher" },
      attributes: [
        "id",
        "fullName",
        "email",
        "phone",
        "gender",
        "birthYear",
        "address",
        "role",
        "slug",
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
            "status",
            "createdAt",
            "updatedAt",
          ],
          include: [
            {
              model: TeacherSubject,
              as: "teacherSubjects",
              attributes: ["id", "price"], // include price
              include: [
                {
                  model: GradeSubject,
                  as: "gradeSubject",
                  attributes: ["id"],
                  include: [
                    { model: Grade, attributes: ["id", "name"] },
                    { model: Subject, attributes: ["id", "name"] },
                  ],
                },
              ],
            },
          ],
        },
      ],
    });

    if (!t)
      return next(new ApiError({ status: 404, message: "Teacher not found" }));

    const flattened = {
      id: t.id,
      fullName: t.fullName,
      email: t.email,
      phone: t.phone,
      gender: t.gender,
      birthYear: t.birthYear,
      address: t.address,
      role: t.role,
      slug: t.slug,
      bio: t.teacher?.bio,
      experience: t.teacher?.experience,
      availability: t.teacher?.availability,
      qualification: t.teacher?.qualification,
      profilePicture: t.teacher?.profilePicture,
      status: t.teacher?.status,
      createdAt: t.teacher?.createdAt,
      updatedAt: t.teacher?.updatedAt,
      subjects:
        t.teacher?.teacherSubjects?.flatMap((ts: any) =>
          ts.gradeSubject
            ? [
                {
                  grade: ts.gradeSubject.grade.name,
                  subject: ts.gradeSubject.subject.name,
                  price: ts.price, // added price here
                },
              ]
            : []
        ) || [],
    };

    new ApiResponse({
      status: 200,
      message: "Teacher fetched successfully",
      data: flattened,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getTeacherBySlugController;
