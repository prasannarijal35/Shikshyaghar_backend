import { Router } from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  getBlogBySlug, 
  updateBlog,
  deleteBlog,
} from "@/controllers/v1/blog";
import blogValidator from "@/validators/v1/blog/Blog.Validator";
import validate from "@/validators/Validate";
import uploadBlogImage from "@/middlewares/multer.middleware";

const router = Router();


router.post(
  "/",
  uploadBlogImage("image"), 
  blogValidator.createBlogValidator(),
  validate,
  createBlog
);


router.get("/", getAllBlogs);


router.get(
  "/slug/:slug",
  blogValidator.getBlogBySlugValidator(),
  validate,
  getBlogBySlug
);


router.get("/:id", blogValidator.getBlogValidator(), validate, getBlogById);


router.put(
  "/:id",
  uploadBlogImage("image"), 
  blogValidator.updateBlogValidator(),
  validate,
  updateBlog
);


router.delete("/:id", blogValidator.deleteBlogValidator(), validate, deleteBlog);

export default router;
