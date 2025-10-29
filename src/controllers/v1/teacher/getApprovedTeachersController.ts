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
import { Op } from "sequelize";

const getApprovedTeachersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const genderParam = Array.isArray(req.query.gender)
      ? req.query.gender[0]
      : req.query.gender;
    const experienceParam = req.query.experience
      ? Number(req.query.experience)
      : undefined;
    const gradeIdParam = req.query.gradeId
      ? Number(req.query.gradeId)
      : undefined;
    const subjectIdParam = req.query.subjectId
      ? Number(req.query.subjectId)
      : undefined;
    const teacherWhere: any = { status: "APPROVED" };
    if (experienceParam) {
      teacherWhere.experience = { [Op.gte]: experienceParam };
    }
    const teacherSubjectsInclude: any = {
      model: TeacherSubject,
      as: "teacherSubjects",
      attributes: ["id", "price"],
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
    };
    if (gradeIdParam || subjectIdParam) {
      teacherSubjectsInclude.include[0].where = {};
      if (gradeIdParam)
        teacherSubjectsInclude.include[0].where.gradeId = gradeIdParam;
      if (subjectIdParam)
        teacherSubjectsInclude.include[0].where.subjectId = subjectIdParam;
      teacherSubjectsInclude.required = true;
    }
    const users = await User.findAll({
      where: {
        role: "teacher",
        ...(genderParam ? { gender: genderParam } : {}),
      },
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
          where: teacherWhere,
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
          include: [teacherSubjectsInclude],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    const flattened = users.map((t: any) => ({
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
                  price: ts.price ?? 0,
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
