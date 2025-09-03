// controllers/v1/user/loginUserController.ts
import { Request, Response } from "express";
import { User } from "@/models/User.model";
import Student from "@/models/Student.model";
import Teacher from "@/models/Teacher.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "secret_key";

export const loginUserController = async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res
        .status(400)
        .json({ message: "Email, password and role are required" });
    }

    // Find user by email
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (user.role !== role) {
      return res.status(400).json({ message: "Invalid role" });
    }

    // Compare password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Fetch role-specific data safely
    let roleData = null;
    if (role === "student") {
      roleData = await Student.findOne({ where: { userId: user.id } });
    } else if (role === "teacher") {
      roleData = await Teacher.findOne({ where: { userId: user.id } });
    }

    // Create JWT token
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
    });

    // Send response
    return res.status(200).json({
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        student: role === "student" ? roleData?.toJSON() : undefined,
        teacher: role === "teacher" ? roleData?.toJSON() : undefined,
      },
    });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({
      message: "Something went wrong",
      errors: [{ message: err.message }],
    });
  }
};

export default loginUserController;
