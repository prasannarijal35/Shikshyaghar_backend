import { Request, Response } from "express";
import { Subject } from "@/models";
import generateUniqueSlug from "@/utils/slugify";

const update = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { name } = req.body;

    // Find the subject by ID
    const subject = await Subject.findByPk(id);
    if (!subject) {
      return res.status(404).json({
        status: 404,
        message: "Subject not found.",
      });
    }

    // Update name and slug if name is provided
    if (name && name !== subject.name) {
      const slug = await generateUniqueSlug({
        model: Subject,
        text: name,
      });
      subject.name = name;
      subject.slug = slug;
    }

    await subject.save();

    return res.status(200).json({
      status: 200,
      message: "Subject updated successfully.",
      data: subject,
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Failed to update subject.",
      error: (error as Error).message,
    });
  }
};

export default update;
