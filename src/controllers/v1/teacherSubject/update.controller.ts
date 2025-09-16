import { Request, Response } from "express";
import TeacherSubject from "@/models/TeacherSubject.model";
import { ApiResponse } from "@/utils";

interface TeacherSubjectUpdateInput {
  startTime?: string;
  duration?: number;
  meetingLink?: string;
  description?: string;
  price?: number;
}

const updateTeacherSubject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      startTime,
      duration,
      meetingLink,
      description,
      price,
    }: TeacherSubjectUpdateInput = req.body;

    const existing = await TeacherSubject.findByPk(id);
    if (!existing) {
      return new ApiResponse({
        status: 404,
        message: "TeacherSubject not found",
        data: null,
      }).send(res);
    }

    if (startTime) {
      const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;
      if (!timeRegex.test(startTime)) {
        return new ApiResponse({
          status: 400,
          message:
            "Invalid startTime format. Use HH:mm or HH:mm:ss (24h format)",
          data: null,
        }).send(res);
      }
      existing.startTime = startTime;
    }

    if (duration !== undefined) {
      if (duration < 1 || duration > 1440) {
        return new ApiResponse({
          status: 400,
          message: "Duration must be between 1 and 1440 minutes",
          data: null,
        }).send(res);
      }
      existing.duration = duration;
    }

    if (meetingLink) {
      existing.meetingLink = meetingLink;
    }

    if (description !== undefined) {
      existing.description = description;
    }

    if (price !== undefined) {
      if (price < 0) {
        return new ApiResponse({
          status: 400,
          message: "Price cannot be negative",
          data: null,
        }).send(res);
      }
      existing.price = price;
    }
    await existing.save();

    const updatedRecord = await TeacherSubject.findByPk(existing.id, {
      include: ["teacher", "gradeSubject"],
    });

    return new ApiResponse({
      status: 200,
      message: "Teacher subject updated successfully",
      data: updatedRecord,
    }).send(res);
  } catch (error) {
    console.error("Error updating TeacherSubject:", error);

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

    return new ApiResponse({
      status: 500,
      message: "Internal server error",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default updateTeacherSubject;
