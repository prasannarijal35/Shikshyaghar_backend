import { User } from "@/models";
import ApiError from "@/utils/apiError";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const removeBearer = (token: string) => {
  return token.split(" ")[1];
};

const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization;

    if (!token || !token.startsWith("Bearer ")) {
      return next(
        new ApiError({
          status: 401,
          message: "Unauthorized: Missing or invalid token",
        })
      );
    }

    const payload: any = jwt.verify(
      removeBearer(token),
      process.env.JWT_SECRET || "secret"
    );

    const user = await User.findByPk(payload.userId);

    if (!user) {
      return next(
        new ApiError({
          status: 401,
          message: "Unauthorized: User not found",
        })
      );
    }

    // Attach the user to the request object for use in subsequent handlers
    (req as any).user = user;

    // Pass control to the next handler
    next();
  } catch (error) {
    // Pass the error to the next handler for centralized error handling
    if (error instanceof jwt.JsonWebTokenError) {
      return next(
        new ApiError({
          status: 401,
          message: "Unauthorized: Invalid token",
        })
      );
    }

    // Pass any other errors
    next(error);
  }
};

export default authMiddleware;
