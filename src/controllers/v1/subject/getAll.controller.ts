import { Request, Response } from "express";
import { Subject } from "@/models";
import { ApiResponse } from "@/utils";

const getAllSubjects = async (req: Request, res: Response) => {
  try {
    const {
      page = "1",
      limit = "10",
      search = "",
      sortBy = "createdAt",
      sortOrder = "DESC",
    } = req.query;

    const pageNumber = parseInt(page as string, 10) || 1;
    const pageSize = parseInt(limit as string, 10) || 10;
    const offset = (pageNumber - 1) * pageSize;

    const where: any = {};
    if (search) {
      where.name = { $iLike: `%${search}%` };
    }

    const { count, rows } = await Subject.findAndCountAll({
      where,
      limit: pageSize,
      offset,
      order: [[sortBy as string, sortOrder as string]],
    });

    return new ApiResponse({
      status: 200,
      message: "Subjects fetched successfully",
      data: {
        items: rows,
        pagination: {
          total: count,
          page: pageNumber,
          limit: pageSize,
          totalPages: Math.ceil(count / pageSize),
        },
      },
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
