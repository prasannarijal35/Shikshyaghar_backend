// src/controllers/v1/review/getReviewById.controller.ts
import { Request, Response, NextFunction } from "express";
import { Review, Teacher, User } from "@/models";
import { ApiResponse } from "@/utils";
import ApiError from "@/utils/apiError";

const getReviewByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const reviewId = Number(req.params.id);
    if (isNaN(reviewId)) {
      return new ApiResponse({
        status: 400,
        message: "Invalid review ID",
        data: null,
      }).send(res);
    }

    const review = await Review.findByPk(reviewId, {
      include: [
        {
          model: Teacher,
          attributes: ["id", "profilePicture"],
          include: [
            {
              model: User,
              attributes: ["fullName","gender"],
            },
          ],
        },
      ],
    });

    if (!review) {
      throw new ApiError({ status: 404, message: "Review not found." });
    }

    // Map the review to include only needed teacher info
    const plain = review.get({ plain: true });
    const responseData = {
      id: plain.id,
      description: plain.description,
      createdAt: plain.createdAt,
      updatedAt: plain.updatedAt,
      fullName: plain.teacher?.user?.fullName || null,
      profilePicture: plain.teacher?.profilePicture || null,
      gender: plain.teacher?.user?.gender || null,
    };

    return new ApiResponse({
      status: 200,
      message: "Review fetched successfully.",
      data: responseData,
    }).send(res);
  } catch (err) {
    next(err);
  }
};
export default getReviewByIdController;