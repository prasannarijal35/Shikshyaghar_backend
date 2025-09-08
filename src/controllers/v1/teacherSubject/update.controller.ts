// src/controllers/teacherSubjectController.ts
import { Request, Response } from "express";
import { TeacherSubject, Teacher, GradeSubject } from "@/models";
import sequelize from "@/config/db.config";

interface TeacherSubjectInputForUpdate {
  gradeSubjectId: number;
  price?: number;
  startTime: string;
  duration: number;
  meetinglink: string;
  description?: string;
}

const updateTeacherSubjects = async (req: Request, res: Response) => {
  const t = await sequelize.transaction();
  try {
    const { teacherId, assignments } = req.body as {
      teacherId: number;
      assignments: TeacherSubjectInputForUpdate[];
    };

    // 1Validate request body
    if (!teacherId || !Array.isArray(assignments) || assignments.length === 0) {
      return res.status(400).json({
        success: false,
        message: "teacherId and assignments are required",
      });
    }

    //  Check if teacher exists
    const teacher = await Teacher.findByPk(teacherId);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    //  Validate assignments
    const invalidAssignments: string[] = [];
    const preparedUpdates: TeacherSubjectInputForUpdate[] = [];

    for (const a of assignments) {
      const gradeSubject = await GradeSubject.findByPk(a.gradeSubjectId);
      if (!gradeSubject) {
        invalidAssignments.push(`GradeSubject not found: ${a.gradeSubjectId}`);
        continue;
      }

      if (!a.startTime || !a.duration || !a.meetinglink) {
        invalidAssignments.push(
          `Missing required fields for gradeSubjectId ${a.gradeSubjectId}. startTime, duration, and meetinglink are required.`
        );
        continue;
      }

      const price = a.price ?? gradeSubject.price;
      const minPrice = gradeSubject.price;
      const maxPrice = gradeSubject.price * 1.1;
      if (price < minPrice || price > maxPrice) {
        invalidAssignments.push(
          `Price for gradeSubjectId ${a.gradeSubjectId} must be at least ${minPrice} and at most ${maxPrice}`
        );
        continue;
      }

      preparedUpdates.push({
        gradeSubjectId: a.gradeSubjectId,
        price,
        startTime: a.startTime,
        duration: a.duration,
        meetinglink: a.meetinglink,
        description: a.description,
      });
    }

    if (invalidAssignments.length > 0) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "Validation errors in assignments",
        errors: invalidAssignments,
      });
    }

    //  Update or create each teacherSubject
    const results: any[] = [];
    for (const a of preparedUpdates) {
      const existing = await TeacherSubject.findOne({
        where: { teacherId, gradeSubjectId: a.gradeSubjectId },
        transaction: t,
      });

      if (existing) {
        await existing.update(
          {
            price: a.price,
            startTime: new Date(a.startTime),
            duration: a.duration,
            meetinglink: a.meetinglink,
            description: a.description,
          },
          { transaction: t }
        );
        results.push(existing);
      } else {
        const created = await TeacherSubject.create(
          {
            teacherId,
            gradeSubjectId: a.gradeSubjectId,
            price: a.price,
            startTime: new Date(a.startTime),
            duration: a.duration,
            meetinglink: a.meetinglink,
            description: a.description,
          },
          { transaction: t }
        );
        results.push(created);
      }
    }

    await t.commit();

    //  Return updated/created teacherSubjects
    const response = results.map((item) => ({
      teacherSubjectId: item.id,
      teacherId: item.teacherId,
      gradeSubjectId: item.gradeSubjectId,
      price: item.price,
      startTime: item.startTime,
      duration: item.duration,
      meetinglink: item.meetinglink,
      description: item.description,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));

    return res.status(200).json({
      success: true,
      message: "Teacher subjects updated successfully",
      data: response,
    });
  } catch (error) {
    await t.rollback();
    console.error("Error updating subjects:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: (error as Error).message,
    });
  }
};
export default updateTeacherSubjects;
