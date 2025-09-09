import { Request, Response } from "express";
import {
  TeacherSubject,
  Teacher,
  GradeSubject,
  User,
  Grade,
  Subject,
} from "@/models";
import sequelize from "@/config/db.config";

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
  startTime: string;
  duration: number;
  meetinglink: string;
  description?: string;
}

const createMultipleTeacherSubjects = async (req: Request, res: Response) => {
  const t = await sequelize.transaction();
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

    const teacher = await Teacher.findByPk(teacherId);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const invalidAssignments: string[] = [];
    const preparedAssignments: TeacherSubjectInputForBulkCreate[] = [];

    for (const a of assignments) {
      if (!a.gradeSubjectId || typeof a.gradeSubjectId !== "number") {
        invalidAssignments.push(`Invalid gradeSubjectId: ${a.gradeSubjectId}`);
        continue;
      }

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

      let price = a.price ?? gradeSubject.price;
      const minPrice = gradeSubject.price;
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

    const gradeSubjectIds = preparedAssignments.map((a) => a.gradeSubjectId);
    const existingAssignments = await TeacherSubject.findAll({
      where: { teacherId, gradeSubjectId: gradeSubjectIds },
      transaction: t,
    });

    if (existingAssignments.length > 0) {
      await t.rollback();
      const duplicateIds = existingAssignments.map((e) => e.gradeSubjectId);
      return res.status(409).json({
        success: false,
        message: `The teacher already has assignments for gradeSubjectIds: ${duplicateIds.join(
          ", "
        )}. Use the update API instead.`,
      });
    }

    const created = await TeacherSubject.bulkCreate(preparedAssignments, {
      transaction: t,
      returning: true,
    });

    const createdWithNested = await TeacherSubject.findAll({
      where: { id: created.map((c) => c.id) },
      include: [
        {
          model: Teacher,
          as: "teacher",
          include: [{ model: User, as: "user" }],
        },
        {
          model: GradeSubject,
          as: "gradeSubject",
          include: [
            { model: Grade, as: "grade" },
            { model: Subject, as: "subject" },
          ],
        },
      ],
      transaction: t,
    });

    await t.commit();

    return res.status(201).json({
      success: true,
      message: "Subjects assigned to teacher successfully.",
      data: createdWithNested,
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
