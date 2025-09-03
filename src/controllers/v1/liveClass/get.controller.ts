import { Request, Response } from "express";
import { LiveClass, Subscription, TeacherSubject } from "@/models";
export const getLiveClassesForStudent = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ status: "error", message: "Unauthorized" });
    }

    const studentId = req.user.id;
    const subscriptions = await Subscription.findAll({
      where: { studentId, status: "active" },
      include: [{ model: TeacherSubject }],
    });

    const liveClasses: any[] = [];
    for (const sub of subscriptions) {
      const classes = await LiveClass.findAll({
        where: {
          teacherSubjectId: sub.teacherSubjectId,
          startTime: { $gte: new Date() },
        },
      });
      liveClasses.push(...classes);
    }

    res.json({ status: "success", data: liveClasses });
  } catch (err: any) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
