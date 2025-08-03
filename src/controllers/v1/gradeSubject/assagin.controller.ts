import { Request, Response } from "express";
import GradeSubject from "@/models/GradeSubject.model";

const assignSubjectToGrade = async (req: Request, res: Response) => {
  const { gradeId, subjectId } = req.body;

  const existing = await GradeSubject.findOne({
    where: { gradeId, subjectId },
  });

  if (existing) {
    return res
      .status(409)
      .json({ message: "Subject is already assigned to this grade." });
  }

  const assignment = await GradeSubject.create({ gradeId, subjectId });

  return res.status(201).json({
    message: "Subject assigned to grade successfully.",
    data: assignment,
  });
};

export default assignSubjectToGrade;
