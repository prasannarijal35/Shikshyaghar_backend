import { Subject } from "@/models";
import { Request, Response } from "express";

const remove = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const subject = await Subject.findByPk(id);

    if (!subject) {
      return res.status(404).json({
        status: 404,
        message: "Subject not found.",
      });
    }

    await subject.destroy();

    return res.status(200).json({
      status: 200,
      message: "Subject deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Failed to delete subject.",
      error: (error as Error).message,
    });
  }
};

export default remove;
