import { Request, Response, NextFunction } from "express";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import Student from "@/models/Student.model";
import Grade from "@/models/Grade.model";

const getMyStudentProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;

    if (!user) {
      return next(new ApiError({ status: 404, message: "User not found" }));
    }

    // 🚨 FIX: Eager load the Student and Grade models using reload()
    const userWithFullStudentData = await user.reload({
      include: [
        {
          model: Student,
          as: "student",
          include: [
            {
              model: Grade,
              as: "grade",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
    });

    return new ApiResponse({
      status: 200,
      message: "Profile fetched successfully",
      data: userWithFullStudentData,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getMyStudentProfileController;
