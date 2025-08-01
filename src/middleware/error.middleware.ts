import { NextFunction, Request, Response } from "express";
import ApiError from "@/utils/apiError";
import { MulterError } from "multer";
import { UniqueConstraintError, ValidationError } from "sequelize";

const errorHandlerMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let error: ApiError;

  // check if error is an instance of ApiError
  if (!(err instanceof ApiError)) {
    if (err instanceof MulterError) {
      error = new ApiError({
        status: 400,
        message: err.message,
        errors: [
          {
            file: err.message,
          },
        ],
      });
    } else {
      if (err instanceof ValidationError) {
        // Handle Sequelize validation error
        const errors = err.errors.map((error) => ({
          [error.path ?? "field"]: error.message,
        }));

        error = new ApiError({
          status: 400,
          message: errors[0][Object.keys(errors[0])[0]],
          errors,
        });
      } else if (err instanceof UniqueConstraintError) {
        const errors = err.errors.map((error) => ({
          [error.path ?? "field"]: error.message,
        }));

        error = new ApiError({
          status: 400,
          message: errors[0][Object.keys(errors[0])[0]],
          errors,
        });
      } else {
        error = new ApiError({
          status: 500,
          message: "Something went wrong",
          errors: [
            {
              message: err.message,
            },
          ],
        });
      }
    }
  } else {
    error = new ApiError({
      status: err.status,
      message: err.message,
      errors: err.errors,
    });
  }

  const response = {
    ...error,
    message: error.message,
    errors: error.errors,
  };

  res.status(error.status).json(response);
  next();
  return;
};

export default errorHandlerMiddleware;
