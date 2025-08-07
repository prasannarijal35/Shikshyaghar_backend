import { Request, Response } from "express";
import { TeacherSubject } from "@/models";

interface GradeSubjectInput {
  gradeSubjectId: number;
  price?: number;
}

const createMultipleTeacherSubjects = async (req: Request, res: Response) => {
  try {
    const { teacherId, assignments } = req.body as {
      teacherId: number;
      assignments: GradeSubjectInput[];
    };

    if (!teacherId || !Array.isArray(assignments) || assignments.length === 0) {
      return res.status(400).json({
        success: false,
        message: "teacherId and assignments are required",
      });
    }

    // ❌ Check if this teacher has already assigned any subjects
    const existingAssignments = await TeacherSubject.findOne({
      where: { teacherId },
    });

    if (existingAssignments) {
      return res.status(409).json({
        success: false,
        message:
          "This teacher has already assigned subjects. Use the update API instead.",
      });
    }

    // ✅ If not assigned yet, allow bulk assignment
    const newAssignments = assignments.map((a) => ({
      teacherId,
      gradeSubjectId: a.gradeSubjectId,
      price: a.price,
    }));

    const created = await TeacherSubject.bulkCreate(newAssignments);

    return res.status(201).json({
      success: true,
      message: "Subjects assigned to teacher successfully.",
      data: created,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: (error as Error).message,
    });
  }
};

export default createMultipleTeacherSubjects;
