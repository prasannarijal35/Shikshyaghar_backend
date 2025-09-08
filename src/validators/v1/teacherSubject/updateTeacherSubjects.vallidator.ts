// src/validators/teacherSubjectValidator.ts
import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "@/utils";

interface TeacherSubjectAssignmentInput {
  gradeSubjectId: number;
  price?: number;
  startTime: string;
  duration: number;
  meetinglink: string;
  description?: string;
}

const validateUpdateTeacherSubjects = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { teacherId, assignments } = req.body as {
    teacherId: number;
    assignments: TeacherSubjectAssignmentInput[];
  };

  const errors: string[] = [];

  // Validate teacherId
  if (!teacherId || typeof teacherId !== "number" || teacherId <= 0) {
    errors.push("teacherId is required and must be a positive number.");
  }

  // Validate assignments array
  if (!Array.isArray(assignments) || assignments.length === 0) {
    errors.push("assignments must be a non-empty array.");
  } else {
    assignments.forEach((a, index) => {
      if (!a.gradeSubjectId || typeof a.gradeSubjectId !== "number") {
        errors.push(
          `assignments[${index}].gradeSubjectId is required and must be a number.`
        );
      }
      if (!a.startTime || typeof a.startTime !== "string") {
        errors.push(
          `assignments[${index}].startTime is required and must be a string.`
        );
      }
      if (!a.duration || typeof a.duration !== "number") {
        errors.push(
          `assignments[${index}].duration is required and must be a number.`
        );
      }
      if (!a.meetinglink || typeof a.meetinglink !== "string") {
        errors.push(
          `assignments[${index}].meetinglink is required and must be a string.`
        );
      }
      if (a.price !== undefined && typeof a.price !== "number") {
        errors.push(
          `assignments[${index}].price must be a number if provided.`
        );
      }
      if (a.description !== undefined && typeof a.description !== "string") {
        errors.push(
          `assignments[${index}].description must be a string if provided.`
        );
      }
    });
  }

  if (errors.length > 0) {
    return new ApiResponse({
      status: 400,
      message: "Validation errors",
      data: null,
      errors,
    }).send(res);
  }

  next();
};

export default validateUpdateTeacherSubjects;
