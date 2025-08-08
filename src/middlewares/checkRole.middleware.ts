import { Role } from "@/enums";
import { ApiError } from "@/utils";
import { NextFunction, Request, Response } from "express";

const checkRole = (role: Role) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user || user.role !== role) {
      throw new ApiError({
        status: 403,
        message: "Forbidden",
      });
    }

    next();
  };
};

export default checkRole;
