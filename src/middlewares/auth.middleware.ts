import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User, Student, Teacher } from "@/models";
import ApiError from "@/utils/apiError";

const removeBearer = (token: string) => token.split(" ")[1];

interface JwtPayload {
  userId: number;
  role: string;
  iat?: number;
  exp?: number;
}

const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(
        new ApiError({ status: 401, message: "Unauthorized: Missing token" })
      );
    }

    const token = removeBearer(authHeader);
    let payload: JwtPayload;

    try {
      payload = jwt.verify(
        token,
        process.env.JWT_SECRET || "secret_key"
      ) as JwtPayload;
    } catch (err) {
      return next(
        new ApiError({ status: 401, message: "Unauthorized: Invalid token" })
      );
    }

    const userIdFromPayload = payload.userId;
    if (typeof userIdFromPayload !== "number" || isNaN(userIdFromPayload)) {
      return next(
        new ApiError({
          status: 401,
          message: "Unauthorized: Invalid userId in token",
        })
      );
    }

    const user = await User.findByPk(userIdFromPayload, {
      include: [
        { model: Student, as: "student" },
        { model: Teacher, as: "teacher" },
      ],
    });

    if (!user) {
      return next(
        new ApiError({ status: 401, message: "Unauthorized: User not found" })
      );
    }

    (req as any).user = user;
    next();
  } catch (err) {
    next(err);
  }
};

export default authMiddleware;
