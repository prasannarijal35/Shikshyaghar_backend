import { Request, Response } from "express";
import { TeacherSubject } from "@/models";

const updateTeacherSubject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // assignment id from URL param
    const { price } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Assignment id is required in params",
      });
    }

    const assignment = await TeacherSubject.findByPk(id);
    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: `Teacher assignment with id ${id} not found`,
      });
    }

    if (price !== undefined) assignment.price = price;

    await assignment.save();

    return res.status(200).json({
      success: true,
      message: "Teacher assignment updated successfully",
      data: assignment,
    });
  } catch (error) {
    console.error("Error updating teacher assignment:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: (error as Error).message,
    });
  }
};
export default updateTeacherSubject;
