import { Request, Response } from "express";
import {
  LiveClass,
  Teacher,
  TeacherSubject,
  GradeSubject,
  Grade,
  Subject,
} from "@/models";
import { ClassStatus } from "@/enums";
import { JwtUser } from "@/types/express";

// AuthRequest interface includes logged-in teacher info
interface AuthRequest extends Request {
  user?: JwtUser;
}

export const createLiveClass = async (req: AuthRequest, res: Response) => {
  try {
    const { meetingLink, startTime, duration, teacherSubjectId } = req.body;

    // Step 1: Ensure user is logged in
    if (!req.user) {
      return res.status(401).json({ status: "error", message: "Unauthorized" });
    }

    // Step 2: Get teacher record for the logged-in user
    const teacher = await Teacher.findOne({ where: { userId: req.user.id } });
    if (!teacher) {
      return res.status(403).json({
        status: "error",
        message: "Teacher profile not found for this user",
      });
    }

    // Step 3: Validate that the teacher owns this subject
    const teacherSubject = await TeacherSubject.findOne({
      where: { id: teacherSubjectId, teacherId: teacher.id },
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

    // Step 4: Create live class
    const liveClass = await LiveClass.create({
      meetingLink,
      startTime,
      duration,
      teacherSubjectId,
    });

    // Step 5: Compute status
    const now = new Date();
    const start = new Date(liveClass.startTime);
    const end = new Date(start.getTime() + liveClass.duration * 60000);

    let status: ClassStatus;
    if (now < start) status = ClassStatus.Upcoming;
    else if (now > end) status = ClassStatus.Completed;
    else status = ClassStatus.Live;

    // Step 6: Fetch full live class with relations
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
