// src/controllers/teacherSubjectController.ts

import { Request, Response } from "express";
import { TeacherSubject, Teacher, GradeSubject } from "@/models";
import sequelize from "@/config/db.config";

// Strict type for update
interface TeacherSubjectInputForUpdate {
  id: number; // existing TeacherSubject ID
  gradeSubjectId?: number;
  price?: number;
  startTime?: string; // ISO string
  duration?: number;
  meetinglink?: string;
  description?: string;
}

const updateMultipleTeacherSubjects = async (req: Request, res: Response) => {
  const t = await sequelize.transaction();
  try {
    const { teacherId, assignments } = req.body as {
      teacherId: number;
      assignments: TeacherSubjectInputForUpdate[];
    };

    if (!teacherId || !Array.isArray(assignments) || assignments.length === 0) {
      return res.status(400).json({
        success: false,
        message: "teacherId and assignments are required",
      });
    }

    const teacher = await Teacher.findByPk(teacherId);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const invalidAssignments: string[] = [];
    const updatedAssignments: any[] = [];

    for (const a of assignments) {
      if (!a.id) {
        invalidAssignments.push(
          "Each assignment must include the existing teacherSubject ID"
        );
        continue;
      }

      const existing = await TeacherSubject.findOne({
        where: { id: a.id, teacherId },
        transaction: t,
      });

      if (!existing) {
        invalidAssignments.push(`TeacherSubject not found with ID ${a.id}`);
        continue;
      }

      // Validate gradeSubjectId if updating
      if (a.gradeSubjectId) {
        const gradeSubject = await GradeSubject.findByPk(a.gradeSubjectId);
        if (!gradeSubject) {
          invalidAssignments.push(
            `GradeSubject not found: ${a.gradeSubjectId}`
          );
          continue;
        }

        // Validate price
        if (a.price !== undefined) {
          const minPrice = gradeSubject.price * 0.9;
          const maxPrice = gradeSubject.price * 1.1;
          if (a.price < minPrice || a.price > maxPrice) {
            invalidAssignments.push(
              `Price for gradeSubjectId ${a.gradeSubjectId} must be within ±10% of base price (${gradeSubject.price})`
            );
            continue;
          }
        }
      }

      // Update fields
      if (a.gradeSubjectId) existing.gradeSubjectId = a.gradeSubjectId;
      if (a.price !== undefined) existing.price = a.price;
      if (a.startTime) existing.startTime = new Date(a.startTime);
      if (a.duration !== undefined) existing.duration = a.duration;
      if (a.meetinglink) existing.meetinglink = a.meetinglink;
      if (a.description !== undefined) existing.description = a.description;

      await existing.save({ transaction: t });
      updatedAssignments.push(existing);
    }

    if (invalidAssignments.length > 0) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "Validation errors in assignments",
        errors: invalidAssignments,
      });
    }

    await t.commit();

    return res.status(200).json({
      success: true,
      message: "Teacher-subject assignments updated successfully.",
      data: updatedAssignments.map((item) => ({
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
      })),
    });
  } catch (error) {
    await t.rollback();
    console.error("Error updating teacher-subject assignments:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: (error as Error).message,
    });
  }
};

export default updateMultipleTeacherSubjects;
