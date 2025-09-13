// src/controllers/v1/review/getByTeacherId.controller.ts
import { Request, Response } from "express";
import { Review, Teacher, User } from "@/models";
import { ApiResponse } from "@/utils";

const getReviewByTeacherIdController = async (req: Request, res: Response) => {
  try {
    const teacherId = parseInt(req.params.teacherId, 10); // or use req.user.id if from JWT
    if (isNaN(teacherId)) {
      return new ApiResponse({
        status: 400,
        message: "Invalid teacherId",
        data: null,
      }).send(res);
    }

    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 10, 100);
    const offset = (page - 1) * limit;

    const { count, rows } = await Review.findAndCountAll({
      where: { teacherId },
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
              as: "user", // match the association alias in Teacher model
              attributes: ["fullName","gender"],
            },
          ],
        },
      ],
    });

    const reviews = rows.map((r) => {
      const plain = r.get({ plain: true });
      return {
        id: plain.id,
        description: plain.description,
        createdAt: plain.createdAt,
        updatedAt: plain.updatedAt,
        fullName: plain.teacher?.user?.fullName || null, // fixed lowercase
        profilePicture: plain.teacher?.profilePicture || null,
        gender: plain.teacher?.user?.gender || null,
      };
    });

    return new ApiResponse({
      status: 200,
      message: `Reviews for teacherId ${teacherId} retrieved successfully.`,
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
    console.error("Error fetching teacher reviews:", error);

    if (error instanceof Error) {
      return new ApiResponse({
        status: 500,
        message: "Failed to fetch teacher reviews.",
        data: null,
        errors: [error.message],
      }).send(res);
    }

    return new ApiResponse({
      status: 500,
      message: "Failed to fetch teacher reviews.",
      data: null,
      errors: ["Unknown error"],
    }).send(res);
  }
};

export default getReviewByTeacherIdController;
