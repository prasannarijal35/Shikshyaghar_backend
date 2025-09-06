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

// AuthRequest interface includes logged-in teacher info
interface AuthRequest extends Request {
  user?: JwtUser;
}

export const updateLiveClass = async (req: AuthRequest, res: Response) => {
  try {
    const id = +req.params.id; // Ensure number type
    const { zoomLink, startTime, duration, teacherSubjectId } = req.body;
    const teacherId = req.user?.id;

    // Find the live class and include its teacherSubject
    const liveClass = await LiveClass.findByPk(id, {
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

    if (!liveClass)
      return res.status(404).json({
        status: "error",
        message: "Live class not found",
      });

    // Ensure the class belongs to the logged-in teacher
    if (liveClass.teacherSubject.teacherId !== teacherId) {
      return res.status(403).json({
        status: "error",
        message: "You can only update your own classes",
      });
    }

    // If teacherSubjectId is updated, validate it belongs to the teacher
    if (
      teacherSubjectId !== undefined &&
      teacherSubjectId !== liveClass.teacherSubjectId
    ) {
      const teacherSubject = await TeacherSubject.findOne({
        where: { id: teacherSubjectId, teacherId },
      });

      if (!teacherSubject) {
        return res.status(403).json({
          status: "error",
          message: "You can only assign your own subjects",
        });
      }
      liveClass.teacherSubjectId = teacherSubjectId;
    }

    // Update other fields
    if (zoomLink !== undefined) liveClass.zoomLink = zoomLink;
    if (startTime !== undefined) liveClass.startTime = startTime;
    if (duration !== undefined) liveClass.duration = duration;

    await liveClass.save();

    // Compute status
    const now = new Date();
    const start = new Date(liveClass.startTime);
    const end = new Date(start.getTime() + liveClass.duration * 60000);
    let status: ClassStatus =
      now < start
        ? ClassStatus.Upcoming
        : now > end
        ? ClassStatus.Completed
        : ClassStatus.Live;

    // Fetch full updated class with relations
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

    res.status(200).json({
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
