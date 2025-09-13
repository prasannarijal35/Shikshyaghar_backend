// src/controllers/v1/review/create.controller.ts
import { Request, Response } from "express";
import Review from "@/models/review.model";
import Teacher from "@/models/Teacher.model";
import User from "@/models/User.model";
import { ApiResponse } from "@/utils";

interface ReviewInput {
  description: string;
}

const createReviewController = async (req: Request, res: Response) => {
  try {
    const { description }: ReviewInput = req.body;

    // Get logged-in user from auth middleware
    const user = (req as any).user;

    if (!user) {
      return new ApiResponse({
        status: 401,
        message: "Unauthorized: User not found",
        data: null,
      }).send(res);
    }

    // Find the teacher associated with this user
    const teacher = await Teacher.findOne({ where: { userId: user.id } });

    if (!teacher) {
      return new ApiResponse({
        status: 400,
        message: "Logged-in user is not a teacher",
        data: null,
      }).send(res);
    }

    const teacherId = teacher.id;

    // Validate required fields
    if (!description) {
      return new ApiResponse({
        status: 400,
        message: "Description is required",
        data: null,
      }).send(res);
    }

    // Check if a review for this teacher already exists
    const existingReview = await Review.findOne({ where: { teacherId } });
    if (existingReview) {
      return new ApiResponse({
        status: 409,
        message: "A review for this teacher already exists",
        data: null,
      }).send(res);
    }

    // Create the review
    const newReview = await Review.create({ teacherId, description });

    // Fetch the review with teacher details
    const createdReview = await Review.findByPk(newReview.id, {
      include: [
        {
          model: Teacher,
          attributes: ["profilePicture"],
          include: [
            {
              model: User,
              as: "user",
              attributes: ["fullName", "gender"],
            },
          ],
        },
      ],
    });

    return new ApiResponse({
      status: 201,
      message: "Review created successfully",
      data: createdReview,
    }).send(res);
  } catch (error) {
    console.error("Error creating review:", error);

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
        message: "Invalid teacherId",
        data: null,
        errors: ["The specified teacher does not exist"],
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

export default createReviewController;
