import { Request, Response } from "express";
import Grade from "@/models/Grade.model";
import GradeSubject from "@/models/GradeSubject.model";
import { ApiResponse } from "@/utils";
import Subject from "@/models/Subject.model";

const getSubjectsByGradeSlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    if (!slug) {
      return new ApiResponse({
        status: 400,
        message: "Grade slug is required",
        data: null,
      }).send(res);
    }

    // Find the grade
    const grade = await Grade.findOne({ where: { slug } });
    if (!grade) {
      return new ApiResponse({
        status: 404,
        message: "Grade not found",
        data: null,
      }).send(res);
    }

    // Get all GradeSubject records for this grade, including subject details
    const gradeSubjects = await GradeSubject.findAll({
      where: { gradeId: grade.id },
      include: [Subject,Grade],
    });

    return new ApiResponse({
      status: 200,
      message: "Subjects fetched successfully",
      data: gradeSubjects,
    }).send(res);

  } catch (error) {
    console.error("Error fetching subjects by grade slug:", error);
    return new ApiResponse({
      status: 500,
      message: "Internal server error",
      data: null,
    }).send(res);
  }
};

export default getSubjectsByGradeSlug;
