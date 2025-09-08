import { Request, Response, NextFunction } from "express";
import { User } from "@/models/User.model";
import Student from "@/models/Student.model";
import Teacher from "@/models/Teacher.model";
import jwt from "jsonwebtoken";
import Role from "@/enums/role";
import { TeacherStatus } from "@/enums"; // make sure APPROVED is here

const JWT_SECRET = process.env.JWT_SECRET || "secret_key";

const loginUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    // 🔹 Fetch user and eager load teacher/student relation
    const user = await User.findOne({
      where: { email },
      include: [
        { model: Student, as: "student" },
        { model: Teacher, as: "teacher" },
      ],
    });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    // 🔹 Extra teacher check
    if (user.role === Role.TEACHER) {
      if (!user.teacher || user.teacher.status !== TeacherStatus.APPROVED) {
        return res.status(403).json({
          success: false,
          message: "Your account is pending verification by admin",
        });
      }
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
      issuer: "ShikshyaGhar",
    });

    const userResponse: any = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    };

    if (user.student) {
      userResponse.student = user.student.toJSON();
    }
    if (user.teacher) {
      userResponse.teacher = user.teacher.toJSON();
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: userResponse,
    });
  } catch (err) {
    next(err);
  }
};

export default loginUserController;
