import { Request, Response } from "express";
import TeacherSubject from "@/models/TeacherSubject.model";
import GradeSubject from "@/models/GradeSubject.model";
import { ApiResponse } from "@/utils";

interface TeacherSubjectInput {
  teacherId: number;
  gradeSubjectId: number;
  startTime: string;
  duration: number;
  meetingLink: string;
  description?: string;
  price?: number;
}

const createTeacherSubject = async (req: Request, res: Response) => {
  try {
    const {
      teacherId,
      gradeSubjectId,
      startTime,
      duration,
      meetingLink,
      description,
      price,
    }: TeacherSubjectInput = req.body;

    // Validate required fields
    if (
      !teacherId ||
      !gradeSubjectId ||
      !startTime ||
      !duration ||
      !meetingLink
    ) {
      return new ApiResponse({
        status: 400,
        message:
          "Missing required fields: teacherId, gradeSubjectId, startTime, duration, meetingLink",
        data: null,
      }).send(res);
    }

    // Validate startTime format (HH:mm or HH:mm:ss)
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;
    if (!timeRegex.test(startTime)) {
      return new ApiResponse({
        status: 400,
        message: "Invalid startTime format. Use HH:mm or HH:mm:ss (24h format)",
        data: null,
      }).send(res);
    }

    // Validate duration
    if (duration < 1 || duration > 1440) {
      return new ApiResponse({
        status: 400,
        message: "Duration must be between 1 and 1440 minutes",
        data: null,
      }).send(res);
    }

    // Check if teacher already has this gradeSubject
    const existing = await TeacherSubject.findOne({
      where: { teacherId, gradeSubjectId },
    });
    if (existing) {
      return new ApiResponse({
        status: 409,
        message: "This grade subject is already assigned to this teacher",
        data: null,
      }).send(res);
    }

    // Fetch standard price from GradeSubject
    const gradeSub = await GradeSubject.findByPk(gradeSubjectId);
    if (!gradeSub) {
      return new ApiResponse({
        status: 400,
        message: "Grade subject not found",
        data: null,
      }).send(res);
    }

    const minPrice = gradeSub.price; // Minimum allowed
    const maxPrice = gradeSub.price * 1.1; // Maximum allowed (10% above standard)

    // Validate price
    if (price !== undefined) {
      if (price < minPrice) {
        return new ApiResponse({
          status: 400,
          message: `Price cannot be lower than the standard price (${minPrice})`,
          data: null,
        }).send(res);
      }
      if (price > maxPrice) {
        return new ApiResponse({
          status: 400,
          message: `Price cannot exceed 10% above the standard price (${maxPrice})`,
          data: null,
        }).send(res);
      }
    }

    // Create new TeacherSubject
    const newAssignment = await TeacherSubject.create({
      teacherId,
      gradeSubjectId,
      startTime,
      duration,
      meetingLink,
      description,
      price,
    });

    // Fetch complete record with associations
    const createdRecord = await TeacherSubject.findByPk(newAssignment.id, {
      include: ["teacher", "gradeSubject"],
    });

    return new ApiResponse({
      status: 201,
      message: "Teacher subject assignment created successfully",
      data: createdRecord,
    }).send(res);
  } catch (error) {
    console.error("Error creating TeacherSubject:", error);

    // Handle Sequelize validation errors
    if ((error as any).name === "SequelizeValidationError") {
      const validationErrors = (error as any).errors.map((err: any) => ({
        field: err.path,
        message: err.message,
      }));

      return new ApiResponse({
        status: 400,
        message: "Validation failed",
        data: null,
        errors: validationErrors,
      }).send(res);
    }

    // Handle foreign key constraint errors
    if ((error as any).name === "SequelizeForeignKeyConstraintError") {
      return new ApiResponse({
        status: 400,
        message: "Invalid teacherId or gradeSubjectId",
        data: null,
        errors: ["The specified teacher or grade subject does not exist"],
      }).send(res);
    }

    return new ApiResponse({
      status: 500,
      message: "Internal server error",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default createTeacherSubject;
