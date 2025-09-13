// src/controllers/v1/review/update.controller.ts
import { Request, Response } from "express";
import Review from "@/models/review.model";
import Teacher from "@/models/Teacher.model";
import User from "@/models/User.model";
import { ApiResponse } from "@/utils";

interface ReviewUpdateInput {
  description: string;
}

const updateReviewController = async (req: Request, res: Response) => {
  try {
    const reviewId = parseInt(req.params.id, 10);
    if (isNaN(reviewId)) {
      return new ApiResponse({
        status: 400,
        message: "Invalid review ID",
        data: null,
      }).send(res);
    }

    const { description }: ReviewUpdateInput = req.body;

    // ✅ Validate required fields
    if (!description) {
      return new ApiResponse({
        status: 400,
        message: "Review description is required",
        data: null,
      }).send(res);
    }

    // ✅ Check if review exists
    const review = await Review.findByPk(reviewId);
    if (!review) {
      return new ApiResponse({
        status: 404,
        message: "Review not found",
        data: null,
      }).send(res);
    }

    // ✅ Update the review
    review.description = description;
    await review.save();

    // ✅ Fetch the updated review with teacher and user details
    const updatedReview = await Review.findByPk(review.id, {
      include: [
        {
          model: Teacher,
          attributes: ["profilePicture"], // teacher fields
          include: [
            {
              model: User,
              as: "user", // alias must match Teacher model
              attributes: ["fullName","gender"], // only fullName
            },
          ],
        },
      ],
    });

    return new ApiResponse({
      status: 200,
      message: "Review updated successfully",
      data: updatedReview,
    }).send(res);
  } catch (error) {
    console.error("Error updating review:", error);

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

    return new ApiResponse({
      status: 500,
      message: "Internal server error",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default updateReviewController;
