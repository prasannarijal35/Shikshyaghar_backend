import { Request, Response } from "express";
import { LiveClass, TeacherSubject } from "@/models";
import { JwtUser } from "@/types/express";
import { Role } from "@/enums";

// AuthRequest interface includes logged-in user info
interface AuthRequest extends Request {
  user?: JwtUser;
}
export const deleteLiveClass = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params; // class ID
    const user = req.user;

    if (!user) {
      return res.status(401).json({ status: "error", message: "Unauthorized" });
    }

    // Find class with its TeacherSubject
    const liveClass = await LiveClass.findByPk(id, {
      include: [{ model: TeacherSubject }],
    });

    if (!liveClass) {
      return res
        .status(404)
        .json({ status: "error", message: "Class not found" });
    }

    // Check role: Admin can delete anything, Teacher only own classes
    if (
      user.role === Role.TEACHER ||
      (Role.ADMIN && liveClass.teacherSubject.teacherId !== user.id)
    ) {
      return res.status(403).json({
        status: "error",
        message: "You can only delete classes for your own subjects",
      });
    }

    // Delete the class
    await liveClass.destroy();

    res.status(200).json({
      status: "success",
      message: "Live class deleted successfully",
    });
  } catch (err: any) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

export default deleteLiveClass;
