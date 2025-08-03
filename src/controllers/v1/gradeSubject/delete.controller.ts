import { Request, Response } from "express";
import GradeSubject from "@/models/GradeSubject.model";

const removeSubjectFromGrade = async (req: Request, res: Response) => {
  const { gradeId, subjectId } = req.body;

  const entry = await GradeSubject.findOne({ where: { gradeId, subjectId } });

  if (!entry) {
    return res.status(404).json({ message: "Assignment not found." });
  }

  await entry.destroy();

  return res
    .status(200)
    .json({ message: "Subject removed from grade successfully." });
};

export default removeSubjectFromGrade;
