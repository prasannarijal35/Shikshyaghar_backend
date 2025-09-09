import { Grade } from "@/models";
import { Request, Response } from "express";

const removeGrade = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const grade = await Grade.findByPk(id);

    if (!grade) {
      return res.status(404).json({
        message: "Grade not found.",
      });
    }

    await grade.destroy();

    return res.status(200).json({
      message: "Grade deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete grade.",
      error: (error as Error).message,
    });
  }
};

export default removeGrade;
