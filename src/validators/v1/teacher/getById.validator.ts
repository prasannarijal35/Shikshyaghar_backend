import { param } from "express-validator";
import { Request, Response, NextFunction } from "express";
import ApiError from "@/utils/apiError";

const validateGetTeacherById = [
  param("id")
    .exists()
    .withMessage("Teacher ID is required")
    .bail()
    .isInt({ gt: 0 })
    .withMessage("Teacher ID must be a positive integer"),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = (req as any).validationErrors?.();
    if (errors && errors.length > 0) {
      return next(new ApiError({ status: 400, message: errors[0].msg }));
    }
    next();
  },
];
export default validateGetTeacherById;
