import { Request, Response } from "express";
import { Blog } from "@/models";
import { ApiResponse } from "@/utils";

const getBlogBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const blog = await Blog.findOne({ where: { slug } });

    if (!blog) {
      return new ApiResponse({
        status: 404,
        message: "Blog not found.",
        data: null,
      }).send(res);
    }

    return new ApiResponse({
      status: 200,
      message: "Blog retrieved successfully.",
      data: blog,
    }).send(res);
  } catch (error) {
    console.error("Error fetching blog by slug:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error while fetching blog.",
      data: null,
    }).send(res);
  }
};

export default getBlogBySlug;
