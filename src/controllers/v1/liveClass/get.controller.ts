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

export const getLiveClasses = async (req: Request, res: Response) => {
  try {
    const { grade, status, sortBy } = req.query; // receive filters & sort from query
    const now = new Date();

    // Fetch all classes with relations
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

    // Flatten and compute status
    const flattenedClasses = classes.map((cls) => {
      const gradeName = cls.teacherSubject.gradeSubject.grade.name;
      const subjectName = cls.teacherSubject.gradeSubject.subject.name;

      const start = new Date(cls.startTime);
      const end = new Date(start.getTime() + cls.duration * 60000);
      let classStatus: ClassStatus;
      if (now < start) classStatus = ClassStatus.Upcoming;
      else if (now > end) classStatus = ClassStatus.Completed;
      else classStatus = ClassStatus.Live;

      return {
        id: cls.id,
        title: `${gradeName} - ${subjectName} Live Class`,
        grade: gradeName,
        subject: subjectName,
        startTime: cls.startTime,
        duration: cls.duration,
        status: classStatus,
        meetingLink: cls.zoomLink,
      };
    });

    // Apply filters
    let filtered = flattenedClasses;
    if (grade) filtered = filtered.filter((c) => c.grade === grade);
    if (status) filtered = filtered.filter((c) => c.status === status);

    // Apply sorting
    if (sortBy === "grade")
      filtered.sort((a, b) => a.grade.localeCompare(b.grade));
    else if (sortBy === "startTime")
      filtered.sort(
        (a, b) =>
          new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
      );
    else if (sortBy === "status") {
      const order: Record<ClassStatus, number> = {
        Live: 0,
        Upcoming: 1,
        Completed: 2,
      };
      filtered.sort((a, b) => order[a.status] - order[b.status]);
    }

    res.json({ status: "success", data: filtered });
  } catch (err: any) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
export default getLiveClasses;
