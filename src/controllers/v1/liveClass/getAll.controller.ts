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

export const getAllLiveClasses = async (req: Request, res: Response) => {
  try {
    const now = new Date();
    const classes = await LiveClass.findAll({
      include: [
        {
          model: TeacherSubject,
          include: [
            { model: Teacher },
            { model: GradeSubject, include: [Grade, Subject] },
          ],
        },
      ],
    });

    // Transform to frontend-friendly format
    const formattedClasses = classes.map((cls) => {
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
        title: `${gradeName}-${subjectName} Live Class`,
        grade: gradeName,
        subject: subjectName,
        startTime: cls.startTime,
        duration: cls.duration,
        status,
        meetingLink: cls.zoomLink,
      };
    });

    res.json({ status: "success", data: formattedClasses });
  } catch (err: any) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
export default getAllLiveClasses;
