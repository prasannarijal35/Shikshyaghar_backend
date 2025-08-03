import { Subject } from "@/models";
import generateUniqueSlug from "@/utils/Slugify";
import { Request, Response } from "express";

const create = async (req: Request, res: Response) => {
  const { name } = req.body;

  const slug = await generateUniqueSlug({
    model: Subject,
    text: name,
  });

  const subject = await Subject.create({
    name,
    slug,
  });

  res.status(201).json({
    message: "Subject Created Successfully.",
    data: subject,
  });
};

export default create;
