import { Request, Response } from "express";
import { Op, WhereOptions } from "sequelize";
import TeacherSubject from "@/models/TeacherSubject.model";
import Teacher from "@/models/Teacher.model";
import GradeSubject from "@/models/GradeSubject.model";
import Grade from "@/models/Grade.model";
import { ApiResponse } from "@/utils";
import { Subject, User } from "@/models";

const getAllTeacherSubjects = async (req: Request, res: Response) => {
  try {
    const {
      page = "1",
      limit = "10",
      search = "",
      teacherId,
      gradeSubjectId,
      minPrice,
      maxPrice,
      sortBy = "createdAt",
      sortOrder = "DESC",
    } = req.query;

    const pageNumber = parseInt(page as string, 10) || 1;
    const pageSize = parseInt(limit as string, 10) || 10;
    const offset = (pageNumber - 1) * pageSize;

    const where: WhereOptions = {};

    if (teacherId) where.teacherId = teacherId;
    if (gradeSubjectId) where.gradeSubjectId = gradeSubjectId;

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice)
        (where.price as any)[Op.gte] = parseFloat(minPrice as string);
      if (maxPrice)
        (where.price as any)[Op.lte] = parseFloat(maxPrice as string);
    }

    const searchConditions: any[] = [];
    if (search) {
      searchConditions.push(
        { description: { [Op.iLike]: `%${search}%` } },
        { meetingLink: { [Op.iLike]: `%${search}%` } },
        { "$teacher.fullName$": { [Op.iLike]: `%${search}%` } },
        { "$gradeSubject.grade.name$": { [Op.iLike]: `%${search}%` } },
        { "$gradeSubject.subject.name$": { [Op.iLike]: `%${search}%` } }
      );
    }

    const { count, rows } = await TeacherSubject.findAndCountAll({
      where: searchConditions.length
        ? { ...where, [Op.or]: searchConditions }
        : where,
      include: [
        {
          model: Teacher,
          as: "teacher",
          include: [{ model: User, as: "user" }],
        },
        {
          model: GradeSubject,
          as: "gradeSubject",
          include: [
            { model: Grade, as: "grade", required: false },
            { model: Subject, as: "subject", required: false },
          ],
        },
      ],
      limit: pageSize,
      offset,
      order: [[sortBy as string, sortOrder as string]],
    });

    //  Format rows like in getTeacherSubjectsDetailsByTeacherId
    const assignments = rows.map((assignment) => {
      const plain = assignment.get({ plain: true });

      if (plain.startTime && plain.duration) {
        const [h, m, s = 0] = plain.startTime.split(":").map(Number);
        const startDate = new Date();
        startDate.setHours(h, m, s, 0);

        const endDate = new Date(startDate);
        endDate.setMinutes(endDate.getMinutes() + plain.duration);

        const formatTime = (d: Date) => d.toTimeString().split(" ")[0];

        const now = new Date();
        let status: "upcoming" | "live" | "completed";
        if (now < startDate) status = "upcoming";
        else if (now >= startDate && now <= endDate) status = "live";
        else status = "completed";

        return {
          ...plain,
          formattedStartTime: formatTime(startDate),
          formattedEndTime: formatTime(endDate),
          status,
        };
      }

      return plain;
    });

    return new ApiResponse({
      status: 200,
      message: "Teacher subjects fetched successfully",
      data: {
        items: assignments,
        pagination: {
          total: count,
          page: pageNumber,
          limit: pageSize,
          totalPages: Math.ceil(count / pageSize),
        },
      },
    }).send(res);
  } catch (error) {
    console.error("Error fetching TeacherSubjects:", error);

    return new ApiResponse({
      status: 500,
      message: "Internal server error",
      data: null,
      errors: [(error as Error).message],
    }).send(res);
  }
};

export default getAllTeacherSubjects;
