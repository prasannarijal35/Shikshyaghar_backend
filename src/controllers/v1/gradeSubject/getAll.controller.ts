import { Request, Response } from "express";
import SubjectGrade from "@/models/GradeSubject.model";
import Grade from "@/models/Grade.model";
import Subject from "@/models/Subject.model";

const getAllSubjectGrades = async (req: Request, res: Response) => {
  try {
    const records = await SubjectGrade.findAll({
      include: [Grade, Subject],
      order: [["createdAt", "DESC"]],
    });
    return res.status(200).json({
      message: "All grade-subject records fetched successfully.",
      data: records,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Failed to fetch grade-subject records.",
      error: error.message || "Internal server error",
    });
  }
};

export default getAllSubjectGrades;
