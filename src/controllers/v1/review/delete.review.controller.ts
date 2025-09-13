// src/controllers/review/deleteReviewController.ts
import { Request, Response, NextFunction } from "express";
import { Review } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import sequelize from "@/config/db.config";

const deleteReviewController = async (req: Request, res: Response, next: NextFunction) => {
  const transaction = await sequelize.transaction();

  try {
    const reviewId = Number(req.params.id);

    if (isNaN(reviewId)) {
      throw new ApiError({
        status: 400,
        message: "Invalid review ID",
      });
    }

    const review = await Review.findByPk(reviewId);

    if (!review) {
      throw new ApiError({
        status: 404,
        message: "Review not found",
      });
    }

    await review.destroy({ transaction });
    await transaction.commit();

    return new ApiResponse({
      status: 200,
      message: "Review deleted successfully",
      data: null,
    }).send(res);

  } catch (err) {
    await transaction.rollback();
    next(err);
  }
};

export default deleteReviewController;
