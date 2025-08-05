import { Request, Response } from "express";
import GradeSubject from "@/models/GradeSubject.model";

const assignSubjectToGrade = async (req: Request, res: Response) => {
  const { gradeId, subjectId, price } = req.body;

  // Basic validation
  if (!gradeId || !subjectId || price === undefined) {
    return res.status(400).json({
      message: "gradeId, subjectId, and price are required.",
    });
  }

  try {
    const existing = await GradeSubject.findOne({
      where: { gradeId, subjectId },
    });

    if (existing) {
      return res.status(409).json({
        message: "Subject is already assigned to this grade.",
      });
    }

    const assignment = await GradeSubject.create({ gradeId, subjectId, price });

    return res.status(201).json({
      message: "Subject assigned to grade successfully with price.",
      data: assignment,
    });
  } catch (error) {
    console.error("Error assigning subject to grade:", error);
    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};

export default assignSubjectToGrade;
