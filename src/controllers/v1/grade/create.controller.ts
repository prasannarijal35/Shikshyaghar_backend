import { Grade } from "@/models";
import generateUniqueSlug from "@/utils/slugify";
import { Request, Response } from "express";

const createGrade = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    const slug = await generateUniqueSlug({
      model: Grade,
      text: name,
    });

    const grade = await Grade.create({
      name,
      slug,
    });

    res.status(201).json({
      message: "Grade created successfully.",
      data: grade,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create grade.",
      error: (error as Error).message,
    });
  }
};

export default createGrade;
