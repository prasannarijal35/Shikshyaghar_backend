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
    // Check if this grade-subject combination already exists
    const existing = await GradeSubject.findOne({
      where: { gradeId, subjectId },
    });

    if (existing) {
      return res.status(409).json({
        message: "Subject is already assigned to this grade.",
      });
    }

    // Create the grade-subject record
    const assignment = await GradeSubject.create({
      gradeId: Number(gradeId),
      subjectId: Number(subjectId),
      price: Number(price), // Ensure price is stored as a number
    });

    return res.status(201).json({
      message: "Subject assigned to grade successfully with price.",
      data: assignment,
    });
  } catch (error) {
    console.error("Error assigning subject to grade:", error);
    return res.status(500).json({
      message: "Internal server error.",
      error: (error as Error).message,
    });
  }
};

export default assignSubjectToGrade;
