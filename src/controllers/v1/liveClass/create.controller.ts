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

// Import JwtUser and Role types
import { JwtUser } from "@/types/express";
import { Role } from "@/enums";

// AuthRequest interface includes logged-in teacher info
interface AuthRequest extends Request {
  user?: JwtUser;
}

export const createLiveClass = async (req: AuthRequest, res: Response) => {
  try {
    const { zoomLink, startTime, duration, teacherSubjectId } = req.body;
    const teacherId = req.user?.id;

    // Validate teacherSubject exists and belongs to logged-in teacher
    const teacherSubject = await TeacherSubject.findOne({
      where: { id: teacherSubjectId, teacherId },
      include: [
        { model: Teacher },
        { model: GradeSubject, include: [Grade, Subject] },
      ],
    });

    if (!teacherSubject) {
      return res.status(403).json({
        status: "error",
        message: "You can only create classes for your own subjects",
      });
    }

    // Create live class
    const liveClass = await LiveClass.create({
      zoomLink,
      startTime,
      duration,
      teacherSubjectId,
    });

    // Compute class status
    const now = new Date();
    const start = new Date(liveClass.startTime);
    const end = new Date(start.getTime() + liveClass.duration * 60000);

    let status: ClassStatus;
    if (now < start) status = ClassStatus.Upcoming;
    else if (now > end) status = ClassStatus.Completed;
    else status = ClassStatus.Live;

    // Fetch full class with relations
    const fullLiveClass = await LiveClass.findByPk(liveClass.id, {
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

    res.status(201).json({
      status: "success",
      data: {
        ...fullLiveClass?.toJSON(),
        status,
      },
    });
  } catch (err: any) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
