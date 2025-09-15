import { Request, Response } from "express";
import { Op } from "sequelize";
import SubjectGrade from "@/models/GradeSubject.model";
import Grade from "@/models/Grade.model";
import Subject from "@/models/Subject.model";

const getAllSubjectGrades = async (req: Request, res: Response) => {
  try {
    const { search } = req.query;

    const records = await SubjectGrade.findAll({
      include: [
        {
          model: Grade,
          where: search
            ? {
                name: {
                  [Op.iLike]: `%${search}%`,
                },
              }
            : undefined,
        },
        {
          model: Subject,
          where: search
            ? {
                name: {
                  [Op.iLike]: `%${search}%`,
                },
              }
            : undefined,
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    const result = records.map((record) => ({
      id: record.id,
      price: record.price,
      grade: {
        id: record.grade?.id,
        name: record.grade?.name,
      },
      subject: {
        id: record.subject?.id,
        name: record.subject?.name,
      },
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    }));

    return res.status(200).json({
      message: "Grade-subject records fetched successfully.",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Failed to fetch grade-subject records.",
      error: error.message || "Internal server error",
    });
  }
};

export default getAllSubjectGrades;
