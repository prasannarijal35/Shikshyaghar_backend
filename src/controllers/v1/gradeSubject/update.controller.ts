import { Request, Response } from "express";
import { GradeSubject } from "@/models";

const updateGradeSubject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { gradeId, subjectId, price } = req.body;

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid grade-subject ID." });
  }

  if (!gradeId && !subjectId && price === undefined) {
    return res.status(400).json({ message: "Nothing to update." });
  }

  try {
    const record = await GradeSubject.findByPk(id);
    if (!record) {
      return res.status(404).json({ message: "Grade-subject record not found." });
    }

    // Check if the new grade-subject combination already exists
    if ((gradeId && subjectId) && (gradeId !== record.gradeId || subjectId !== record.subjectId)) {
      const existing = await GradeSubject.findOne({ where: { gradeId, subjectId } });
      if (existing) {
        return res.status(409).json({
          message: "This subject is already assigned to the specified grade.",
        });
      }
    }

    // Update the record
    if (gradeId) record.gradeId = gradeId;
    if (subjectId) record.subjectId = subjectId;
    if (price !== undefined) record.price = price;

    await record.save();

    return res.status(200).json({
      message: "Grade-subject record updated successfully.",
      data: record,
    });
  } catch (error: any) {
    console.error("Error updating grade-subject:", error);
    return res.status(500).json({
      message: "Internal server error.",
      error: error.message || "Something went wrong",
    });
  }
};

export default updateGradeSubject;
