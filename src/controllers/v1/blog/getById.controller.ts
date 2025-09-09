  import { Request, Response } from "express";
  import { Blog } from "@/models";
  import { ApiResponse } from "@/utils";

  const getBlogById = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);

      const blog = await Blog.findByPk(id);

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
      console.error("Error fetching blog by ID:", error);
      return new ApiResponse({
        status: 500,
        message: "Internal server error while fetching blog.",
        data: null,
      }).send(res);
    }
  };

  export default getBlogById;
