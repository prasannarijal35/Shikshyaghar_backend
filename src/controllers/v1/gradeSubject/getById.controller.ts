import { Request, Response } from "express";
import Grade from "@/models/Grade.model";
import Subject from "@/models/Subject.model";
import GradeSubject from "@/models/GradeSubject.model";

const getSubjectGradeById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid grade-subject ID." });
  }

  try {
    // Fetch grade-subject record with associated grade and subject
    const record = await GradeSubject.findByPk(id, {
      include: [Grade, Subject],
    });

    if (!record) {
      return res.status(404).json({ message: "Grade-subject record not found." });
    }

    return res.status(200).json({
      message: "Grade-subject record fetched successfully.",
      data: {
        id: record.id,
        grade: record.grade ? { id: record.grade.id, name: record.grade.name } : null,
        subject: record.subject ? { id: record.subject.id, name: record.subject.name } : null,
        price: record.price, // Explicitly returning price
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      },
    });
  } catch (error: any) {
    console.error("Error fetching grade-subject record:", error);
    return res.status(500).json({
      message: "Failed to fetch grade-subject record.",
      error: error.message || "Internal server error",
    });
  }
};

export default getSubjectGradeById;
