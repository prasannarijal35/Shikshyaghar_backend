// src/controllers/teacherSubjectController.ts

import { Request, Response } from "express";
import { TeacherSubject, Teacher, GradeSubject } from "@/models";
import sequelize from "@/config/db.config";

// Strict type for bulkCreate
interface TeacherSubjectInputForBulkCreate {
  teacherId: number;
  gradeSubjectId: number;
  price: number;
  startTime: Date;
  duration: number;
  meetinglink: string;
  description?: string;
}

interface GradeSubjectInput {
  gradeSubjectId: number;
  price?: number;
  startTime: string; // ISO string, required
  duration: number; // required
  meetinglink: string; // required
  description?: string;
}

const createMultipleTeacherSubjects = async (req: Request, res: Response) => {
  const t = await sequelize.transaction();
  try {
    const { teacherId, assignments } = req.body as {
      teacherId: number;
      assignments: GradeSubjectInput[];
    };

    // 1️⃣ Validate request body
    if (!teacherId || !Array.isArray(assignments) || assignments.length === 0) {
      return res.status(400).json({
        success: false,
        message: "teacherId and assignments are required",
      });
    }

    // 2️⃣ Check if teacher exists
    const teacher = await Teacher.findByPk(teacherId);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    // 3️⃣ Validate assignments and prepare for bulkCreate
    const invalidAssignments: string[] = [];
    const preparedAssignments: TeacherSubjectInputForBulkCreate[] = [];

    for (const a of assignments) {
      // Validate gradeSubjectId
      if (!a.gradeSubjectId || typeof a.gradeSubjectId !== "number") {
        invalidAssignments.push(`Invalid gradeSubjectId: ${a.gradeSubjectId}`);
        continue;
      }

      const gradeSubject = await GradeSubject.findByPk(a.gradeSubjectId);
      if (!gradeSubject) {
        invalidAssignments.push(`GradeSubject not found: ${a.gradeSubjectId}`);
        continue;
      }

      // Validate required fields
      if (!a.startTime || !a.duration || !a.meetinglink) {
        invalidAssignments.push(
          `Missing required fields for gradeSubjectId ${a.gradeSubjectId}. startTime, duration, and meetinglink are required.`
        );
        continue;
      }

      let price = a.price ?? gradeSubject.price;

      // Ensure price is within ±10% of base price
      const minPrice = gradeSubject.price * 0.9;
      const maxPrice = gradeSubject.price * 1.1;
      if (price < minPrice || price > maxPrice) {
        invalidAssignments.push(
          `Price for gradeSubjectId ${a.gradeSubjectId} must be within ±10% of base price (${gradeSubject.price})`
        );
        continue;
      }

      preparedAssignments.push({
        teacherId,
        gradeSubjectId: a.gradeSubjectId,
        price,
        startTime: new Date(a.startTime),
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

    // 4️⃣ Check if teacher already has assignments
    const existingAssignments = await TeacherSubject.findOne({
      where: { teacherId },
      transaction: t,
    });
    if (existingAssignments) {
      await t.rollback();
      return res.status(409).json({
        success: false,
        message:
          "This teacher has already assigned subjects. Use the update API instead.",
      });
    }

    // 5️⃣ Bulk create assignments
    const created = await TeacherSubject.bulkCreate(preparedAssignments, {
      transaction: t,
    });

    await t.commit();

    // ✅ Map 'id' to 'teacherSubjectId' for frontend
    const createdWithTeacherSubjectId = created.map((item) => ({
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

    return res.status(201).json({
      success: true,
      message: "Subjects assigned to teacher successfully.",
      data: createdWithTeacherSubjectId,
    });
  } catch (error) {
    await t.rollback();
    console.error("Error assigning subjects:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: (error as Error).message,
    });
  }
};

export default createMultipleTeacherSubjects;
