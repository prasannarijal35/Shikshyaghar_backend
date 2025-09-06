// src/controllers/v1/liveClass/getTeacherClasses.controller.ts
import { Request, Response } from "express";
import {
  LiveClass,
  TeacherSubject,
  GradeSubject,
  Grade,
  Subject,
  Teacher,
} from "@/models";
import { ClassStatus } from "@/enums";
import { JwtUser } from "@/types/express";

interface AuthRequest extends Request {
  user?: JwtUser;
}

export const getTeacherLiveClasses = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const teacherId = req.user?.id;
    if (!teacherId) {
      return res.status(401).json({ status: "error", message: "Unauthorized" });
    }

    const now = new Date();

    // Fetch only classes where TeacherSubject.teacherId = logged-in teacher
    const classes = await LiveClass.findAll({
      include: [
        {
          model: TeacherSubject,
          where: { teacherId }, // 👈 filter here
          include: [
            { model: Teacher },
            { model: GradeSubject, include: [Grade, Subject] },
          ],
        },
      ],
    });

    // Transform into frontend-friendly shape
    const teacherClasses = classes.map((cls) => {
      const gradeName = cls.teacherSubject.gradeSubject.grade.name;
      const subjectName = cls.teacherSubject.gradeSubject.subject.name;

      const start = new Date(cls.startTime);
      const end = new Date(start.getTime() + cls.duration * 60000);

      let status: ClassStatus;
      if (now < start) status = ClassStatus.Upcoming;
      else if (now > end) status = ClassStatus.Completed;
      else status = ClassStatus.Live;

      return {
        id: cls.id,
        title: `${gradeName} - ${subjectName} Live Class`,
        grade: gradeName,
        subject: subjectName,
        startTime: cls.startTime,
        duration: cls.duration,
        status,
        meetingLink: cls.zoomLink,
        teacherSubject: cls.teacherSubject,
      };
    });

    res.json({ status: "success", data: teacherClasses });
  } catch (err: any) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
