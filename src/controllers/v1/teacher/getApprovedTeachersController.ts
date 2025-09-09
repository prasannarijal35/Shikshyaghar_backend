// controllers/v1/teacher/getApprovedTeachersController.ts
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

const getApprovedTeachersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const teachers = await User.findAll({
      where: { role: "teacher" },
      attributes: [
        "id",
        "slug",
        "fullName",
        "email",
        "phone",
        "gender",
        "birthYear",
        "address",
        "role",
      ],
      include: [
        {
          model: Teacher,
          as: "teacher",
          where: { status: "APPROVED" },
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
          include: [
            {
              model: TeacherSubject,
              as: "teacherSubjects",
              attributes: ["id", "price"], // ✅ include price here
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
      order: [["createdAt", "DESC"]],
    });

    const flattened = teachers.map((t: any) => ({
      id: t.id,
      slug: t.slug,
      fullName: t.fullName,
      email: t.email,
      phone: t.phone,
      gender: t.gender,
      birthYear: t.birthYear,
      address: t.address,
      role: t.role,
      bio: t.teacher?.bio,
      experience: t.teacher?.experience,
      availability: t.teacher?.availability,
      qualification: t.teacher?.qualification,
      profilePicture: t.teacher?.profilePicture,
      documentUrl: t.teacher?.documentUrl,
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
                  price: ts.price ?? 0, // ✅ expose price in response
                },
              ]
            : []
        ) || [],
    }));

    new ApiResponse({
      status: 200,
      message: "Approved teachers fetched successfully",
      data: flattened,
    }).send(res);
  } catch (err) {
    next(err);
  }
};

export default getApprovedTeachersController;
