import { Request, Response, NextFunction } from "express";
import { User } from "@/models/User.model";
import Student from "@/models/Student.model";
import Teacher from "@/models/Teacher.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "secret_key";

const loginUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required" });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    // Only fetch teacher/student details if profile is completed
    let roleData = null;
    if (user.profileCompleted) {
      if (user.role === "student")
        roleData = await Student.findOne({ where: { userId: user.id } });
      else if (user.role === "teacher")
        roleData = await Teacher.findOne({ where: { userId: user.id } });
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
      issuer: "ShikshyaGhar",
    });

    return res.status(200).json({
      token,
      needsProfileSetup: !user.profileCompleted,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profileCompleted: user.profileCompleted,
        student: user.role === "student" ? roleData?.toJSON() : undefined,
        teacher: user.role === "teacher" ? roleData?.toJSON() : undefined,
      },
    });
  } catch (err) {
    next(err);
  }
};

export default loginUserController;
