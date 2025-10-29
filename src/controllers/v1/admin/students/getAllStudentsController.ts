// controllers/v1/admin/getAllStudentsController.ts
import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";

const getAllStudentsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      page = "1",
      limit = "10",
      gender,
      birthYear,
    } = req.query;

    const pageNumber = parseInt(page as string, 10) || 1;
    const pageSize = parseInt(limit as string, 10) || 10;
    const offset = (pageNumber - 1) * pageSize;

    // Build filters
    const where: any = { role: "student" };
    if (gender) where.gender = gender;
    if (birthYear) where.birthYear = Number(birthYear);

    // Count total
    const total = await User.count({ where });

    // Fetch paginated data
    const students = await User.findAll({
      where,
      attributes: [
        "id",
        "fullName",
        "email",
        "phone",
        "gender",
        "birthYear",
        "createdAt",
        "updatedAt",
      ],
      order: [["createdAt", "DESC"]],
      limit: pageSize,
      offset,
    });

    return new ApiResponse({
      status: 200,
      message: "Students fetched successfully",
      data: {
        items: students,
        pagination: {
          total,
          page: pageNumber,
          limit: pageSize,
          totalPages: Math.ceil(total / pageSize),
        },
      },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getAllStudentsController;
