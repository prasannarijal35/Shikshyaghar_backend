// src/controllers/v1/review/getAllReviews.controller.ts
import { Request, Response } from "express";
import { Review, Teacher, User } from "@/models";
import { ApiResponse } from "@/utils";

const getAllReviewsController = async (req: Request, res: Response) => {
  try {
    // Pagination
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 20, 100);
    const offset = (page - 1) * limit;

    const { count, rows } = await Review.findAndCountAll({
      attributes: ["id", "description", "createdAt", "updatedAt"],
      limit,
      offset,
      order: [["createdAt", "DESC"]],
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

    // Map to desired format
    const reviews = rows.map((r) => {
      const plain = r.get({ plain: true });
      return {
        id: plain.id,
        description: plain.description,
        createdAt: plain.createdAt,
        updatedAt: plain.updatedAt,
        fullName: plain.teacher?.user?.fullName || null,
        profilePicture: plain.teacher?.profilePicture || null,
        gender: plain.teacher?.user?.gender || null,
      };
    });

    return new ApiResponse({
      status: 200,
      message: "All reviews fetched successfully",
      data: {
        reviews,
        pagination: {
          totalItems: count,
          totalPages: Math.ceil(count / limit),
          currentPage: page,
          pageSize: limit,
        },
      },
    }).send(res);
  } catch (error: unknown) {
    console.error("Error fetching reviews:", error);
    return new ApiResponse({
      status: 500,
      message: "Failed to fetch reviews",
      data: null,
      errors: error instanceof Error ? [error.message] : ["Unknown error"],
    }).send(res);
  }
};

export default getAllReviewsController;
