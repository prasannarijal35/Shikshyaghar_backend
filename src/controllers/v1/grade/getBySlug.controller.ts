import { Request, Response } from "express";
import Grade from "@/models/Grade.model";
import { ApiResponse } from "@/utils";

const getBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    if (!slug) {
      return new ApiResponse({
        status: 400,
        message: "Grade slug is required",
        data: null,
      }).send(res);
    }

    const grade = await Grade.findOne({ where: { slug } });

    if (!grade) {
      return new ApiResponse({
        status: 404,
        message: "Grade not found",
        data: null,
      }).send(res);
    }

    return new ApiResponse({
      status: 200,
      message: "Grade retrieved successfully",
      data: grade,
    }).send(res);
  } catch (error) {
    console.error("Error fetching grade by slug:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error while fetching grade",
      data: null,
    }).send(res);
  }
};

export default getBySlug;
