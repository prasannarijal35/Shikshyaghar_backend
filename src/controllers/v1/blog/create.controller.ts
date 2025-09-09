// src/controllers/blog/createBlogController.ts
import { Request, Response, NextFunction } from "express";
import { Blog } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import sequelize from "@/config/db.config";
import { generateFileURL } from "@/middlewares/multer.middleware"; // your helper

const createBlogController = async (req: Request, res: Response, next: NextFunction) => {
  const transaction = await sequelize.transaction();

  try {
    const { title, category, description } = req.body;

    // Validate required fields
    if (!title || !category || !description) {
      throw new ApiError({
        status: 400,
        message: "Title, category, and description are required",
      });
    }

    // Generate unique slug
    const slug = await generateUniqueSlug({ model: Blog, text: title });

    // Handle uploaded image
    const imageFile = req.file;
    if (!imageFile) {
      throw new ApiError({
        status: 400,
        message: "Blog image is required",
      });
    }

    const image = generateFileURL(imageFile.filename);
    if (!image) {
      throw new ApiError({
        status: 500,
        message: "Failed to generate image URL",
      });
    }

    // Create Blog
    const blog = await Blog.create(
      {
        title,
        category,
        description,
        image,
        slug,
      },
      { transaction }
    );

    await transaction.commit();

    return new ApiResponse({
      status: 201,
      message: "Blog created successfully.",
      data: blog,
    }).send(res);

  } catch (err) {
    await transaction.rollback();
    next(err);
  }
};

export default createBlogController;
