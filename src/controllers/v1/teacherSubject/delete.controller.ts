import { TeacherSubject } from "@/models";
import { Request, Response } from "express";

const remove = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const teacherSubject = await TeacherSubject.findByPk(id);

    if (!teacherSubject) {
      return res.status(404).json({
        status: 404,
        message: "Subject not found.",
      });
    }

    await teacherSubject.destroy();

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
