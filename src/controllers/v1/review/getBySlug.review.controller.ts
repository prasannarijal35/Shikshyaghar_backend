// src/controllers/review/getReviewBySlugController.ts
import { Request, Response, NextFunction } from "express";
import { Review, Teacher, User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

export const getReviewBySlugController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;

    const teacher = await Teacher.findOne({
      include: [{ model: User, where: { slug } }],
    });

    if (!teacher) {
      throw new ApiError({ status: 404, message: "Teacher not found." });
    }

    const reviews = await Review.findAll({
      where: { teacherId: teacher.id },
      include: [
        {
          model: Teacher,
          attributes: ["id", "profilePicture"],
          include: [{ model: User, attributes: ["fullName", "slug", "gender"] }],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    return new ApiResponse({
      status: 200,
      message: "Reviews fetched successfully.",
      data: reviews,
    }).send(res);
  } catch (err) {
    next(err);
  }
};
