import { Grade } from "@/models";
import { Request, Response } from "express";

const removeGrade = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const subject = await Grade.findByPk(id);

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found.",
      });
    }

    await subject.destroy();

    return res.status(200).json({
      message: "Subject deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete subject.",
      error: (error as Error).message,
    });
  }
};

export default removeGrade;
