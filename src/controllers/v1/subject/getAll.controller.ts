import { Request, Response } from "express";
import { Subject } from "@/models";
import { ApiResponse } from "@/utils";

const get = async (req: Request, res: Response) => {
  try {
    const students = await Subject.findAll({
      order: [["createdAt", "DESC"]],
    });

    new ApiResponse({
      status: 200,
      message: "Students retrieved successfully",
      data: students,
    }).send(res);
  } catch (error) {
    console.error("Error fetching students:", error);
    new ApiResponse({
      status: 500,
      message: "Internal server error while fetching students",
      data: null,
    }).send(res);
  }
};

export default get;
