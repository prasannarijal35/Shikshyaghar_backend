import { User } from "@/models";
import { ApiError } from "@/utils";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

// Helper to remove "Bearer " prefix from authorization header
const removeBearer = (token: string) => {
  return token.split(" ")[1];
};

const authMiddleware = async (
  req: Request & { user?: User }, // Extend req type to include user
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized: No token provided",
      });
    }

    const token = removeBearer(authHeader);

    if (!token) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized: Invalid token format",
      });
    }

    // Verify token using your JWT secret
    const payload = jwt.verify(token, process.env.JWT_SECRET || "secret") as {
      userId: number;
      // add other properties if present in your token payload
    };

    // Fetch user by ID from DB
    const user = await User.findByPk(payload.userId);

    if (!user) {
      throw new ApiError({
        status: 401,
        message: "Unauthorized: User not found",
      });
    }

    // Attach user to request object for downstream middleware/controllers
    req.user = user;

    next();
  } catch (error) {
    // You can log error if needed here
    throw new ApiError({
      status: 401,
      message: "Unauthorized",
    });
  }
};

export default authMiddleware;
