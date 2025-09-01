import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "@/models";
import ApiError from "@/utils/apiError";
import ApiResponse from "@/utils/apiResponse";

const loginUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    // find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new ApiError({
        status: 401,
        message: "Invalid email or password",
      });
    }

    // check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new ApiError({
        status: 401,
        message: "Invalid email or password",
      });
    }

    // ensure JWT_SECRET exists
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not defined");
    }

    // generate JWT
    const token = jwt.sign({ userId: user.id, role: user.role }, jwtSecret, {
      algorithm: "HS256",
      issuer: "Sanjeev",
      expiresIn: "1h",
    });

    // exclude password from response
    const { password: _, ...userData } = user.get();

    new ApiResponse({
      status: 200,
      message: "Login successful",
      data: { token, user: userData },
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default loginUserController;
