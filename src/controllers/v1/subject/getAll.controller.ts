import { Request, Response } from "express";
import { Subject } from "@/models";
import { ApiResponse } from "@/utils";

const getAllSubjects = async (_req: Request, res: Response) => {
  try {
    const subjects = await Subject.findAll({
      order: [["createdAt", "DESC"]],
    });

    return new ApiResponse({
      status: 200,
      message: "All subjects fetched successfully",
      data: subjects,
    }).send(res);
  } catch (error) {
    console.error("Error fetching subjects:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error while fetching subjects",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};
export default getAllSubjects;
