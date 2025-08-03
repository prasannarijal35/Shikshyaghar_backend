import { Request, Response } from "express";
import { Grade } from "@/models";
import { ApiResponse } from "@/utils";

const getById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const grade = await Grade.findByPk(id);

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
    console.error("Error fetching grade by ID:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error while fetching grade",
      data: null,
    }).send(res);
  }
};

export default getById;
