import { Request, Response } from "express";
import { Blog } from "@/models";
import { ApiResponse } from "@/utils";

const deleteBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findByPk(id);

    if (!blog) {
      return new ApiResponse({
        status: 404,
        message: "Blog not found.",
      }).send(res);
    }

    await blog.destroy();

    return new ApiResponse({
      status: 200,
      message: "Blog deleted successfully.",
    }).send(res);
  } catch (error) {
    console.error("Error deleting blog:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error while deleting blog.",
      data: null,
    }).send(res);
  }
};

export default deleteBlog;
