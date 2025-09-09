import { Request, Response } from "express";
import { Blog } from "@/models";
import generateUniqueSlug from "@/utils/slugify";
import { ApiResponse } from "@/utils";
import { generateFileURL } from "@/middlewares/multer.middleware";

const updateBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, category, description } = req.body;
    const imageFile = req.file; // new image uploaded (if any)

    const blog = await Blog.findByPk(id);
    if (!blog) {
      return new ApiResponse({ status: 404, message: "Blog not found." }).send(res);
    }

    // Update slug only if title changed
    if (title && title !== blog.title) {
      const slug = await generateUniqueSlug({ model: Blog, text: title });
      blog.slug = slug;
    }

    // Update other fields
    if (title) blog.title = title;
    if (category) blog.category = category;
    if (description) blog.description = description;
    if (imageFile) blog.image = generateFileURL(imageFile.filename)!;

    await blog.save();

    return new ApiResponse({
      status: 200,
      message: "Blog updated successfully.",
      data: blog,
    }).send(res);
  } catch (error) {
    console.error("Error updating blog:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error while updating blog.",
      data: null,
    }).send(res);
  }
};

export default updateBlog;
