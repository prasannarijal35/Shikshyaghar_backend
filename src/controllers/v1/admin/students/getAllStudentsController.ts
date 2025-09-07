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
    // Optional: filter by gender, birthYear, etc.
    const gender =
      typeof req.query.gender === "string" ? req.query.gender : undefined;
    const birthYear =
      typeof req.query.birthYear === "string"
        ? Number(req.query.birthYear)
        : undefined;

    const students = await User.findAll({
      where: {
        role: "student",
        ...(gender ? { gender } : {}),
        ...(birthYear ? { birthYear } : {}),
      },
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
    });

    new ApiResponse({
      status: 200,
      message: "All students fetched successfully",
      data: students,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getAllStudentsController;
