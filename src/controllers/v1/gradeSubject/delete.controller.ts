import { Request, Response } from "express";
import GradeSubject from "@/models/GradeSubject.model";

const removeController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID is required." });
    }

    const entry = await GradeSubject.findByPk(Number(id));

    if (!entry) {
      return res.status(404).json({ message: "Assignment not found." });
    }

    await entry.destroy();

    return res
      .status(200)
      .json({ message: "Subject removed from grade successfully." });
  } catch (error) {
    console.error("Error deleting grade-subject assignment:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

export default removeController;
