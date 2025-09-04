import { Request, Response, NextFunction } from "express";
import { User } from "@/models/User.model";
import Student from "@/models/Student.model";
import Teacher from "@/models/Teacher.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "secret_key";

export const loginUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Fetch role-specific data
    let roleData = null;
    if (user.role === "student") {
      roleData = await Student.findOne({ where: { userId: user.id } });
    } else if (user.role === "teacher") {
      roleData = await Teacher.findOne({ where: { userId: user.id } });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
      issuer: "ShikshyaGhar",
    });

    // Return response
    return res.status(200).json({
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        student: user.role === "student" ? roleData?.toJSON() : undefined,
        teacher: user.role === "teacher" ? roleData?.toJSON() : undefined,
      },
    });
  } catch (err: any) {
    console.error(err);
    next(err);
  }
};

export default loginUserController;
