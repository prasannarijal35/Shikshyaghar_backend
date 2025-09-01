import { Request, Response } from "express";
import { Grade } from "@/models";
import { ApiResponse } from "@/utils";

const getAllGrades = async (req: Request, res: Response) => {
  try {
    const grades = await Grade.findAll({
      order: [["createdAt", "DESC"]],
    });

    new ApiResponse({
      status: 200,
      message: "Grades retrieved successfully",
      data: grades,
    }).send(res);
  } catch (error) {
    console.error("Error fetching grades:", error);
    new ApiResponse({
      status: 500,
      message: "Internal server error while fetching grades",
      data: null,
    }).send(res);
  }
};

export default getAllGrades;
