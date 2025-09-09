import { Request, Response } from "express";
import { Grade } from "@/models";
import generateUniqueSlug from "@/utils/slugify";
import { ApiResponse } from "@/utils";

const updateGrade = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const grade = await Grade.findByPk(id);

    if (!grade) {
      return new ApiResponse({
        status: 404,
        message: "Grade not found",
      }).send(res);
    }

    // Update slug only if name is changed
    if (name && name !== grade.name) {
      const slug = await generateUniqueSlug({
        model: Grade,
        text: name,
      });
      grade.slug = slug;
    }

    if (name) {
      grade.name = name;
    }

    await grade.save();

    return new ApiResponse({
      status: 200,
      message: "Grade updated successfully",
      data: grade,
    }).send(res);
  } catch (error) {
    console.error("Error updating grade:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error while updating grade",
      data: null,
    }).send(res);
  }
};

export default updateGrade;
