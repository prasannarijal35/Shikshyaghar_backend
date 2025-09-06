import { Request, Response } from "express";
import {
  LiveClass,
  TeacherSubject,
  GradeSubject,
  Grade,
  Subject,
  Teacher,
  Subscription,
} from "@/models";
import { ClassStatus } from "@/enums";
import SubscriptionStatus from "@/enums/subscriptionStatus";
import { JwtUser } from "@/types/express";

interface AuthRequest extends Request {
  user?: JwtUser;
}

export const getStudentLiveClasses = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const studentId = req.user?.id;
    if (!studentId) {
      return res.status(401).json({ status: "error", message: "Unauthorized" });
    }

    const now = new Date();

    // 1. Get student subscriptions
    const subscriptions = await Subscription.findAll({
      where: {
        studentId,
        status: SubscriptionStatus.ACTIVE,
      },
    });

    if (!subscriptions.length) {
      return res.json({ status: "success", data: [] });
    }

    // 2. Filter out expired subscriptions
    const validSubs = subscriptions.filter((sub) => sub.endDate >= now);

    const teacherSubjectIds = validSubs.map((sub) => sub.teacherSubjectId);

    if (!teacherSubjectIds.length) {
      return res.json({ status: "success", data: [] });
    }

    // 3. Fetch classes only from subscribed teacherSubjects
    const classes = await LiveClass.findAll({
      where: { teacherSubjectId: teacherSubjectIds },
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

    // 4. Transform into frontend shape
    const formatted = classes.map((cls) => {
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

    res.json({ status: "success", data: formatted });
  } catch (err: any) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
