import { Request, Response } from "express";
import { Blog } from "@/models";
import { ApiResponse } from "@/utils";

const getAllBlogs = async (req: Request, res: Response) => {
  try {
    const blogs = await Blog.findAll({
      order: [["createdAt", "DESC"]],
    });

    return new ApiResponse({
      status: 200,
      message: "Blogs retrieved successfully.",
      data: blogs,
    }).send(res);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error while fetching blogs.",
      data: null,
    }).send(res);
  }
};

export default getAllBlogs;
