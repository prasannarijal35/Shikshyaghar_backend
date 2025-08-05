import { Request, Response } from "express";
import SubjectGrade from "@/models/GradeSubject.model";
import Grade from "@/models/Grade.model";
import Subject from "@/models/Subject.model";

const getSubjectGradeById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid grade-subject ID." });
  }

  try {
    const record = await SubjectGrade.findByPk(id, {
      include: [Grade, Subject],
    });

    if (!record) {
      return res
        .status(404)
        .json({ message: "Grade-subject record not found." });
    }

    return res.status(200).json({
      message: "Grade-subject record fetched successfully.",
      data: {
        id: record.id,
        grade: record.grade,
        subject: record.subject,
        price: record.price, // ✅ this will return the price
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      },
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Failed to fetch grade-subject record.",
      error: error.message || "Internal server error",
    });
  }
};

export default getSubjectGradeById;
