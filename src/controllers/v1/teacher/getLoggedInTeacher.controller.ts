import { Request, Response, NextFunction } from "express";
import { Teacher, User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const getLoggedInTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user as User;
    if (!user) throw new ApiError({ status: 401, message: "Unauthorized" });

    const teacher = await Teacher.findOne({ where: { userId: user.id } });

    new ApiResponse({
      status: 200,
      message: "Teacher profile fetched successfully",
      data: {
        user: user.toJSON(),
        teacher: teacher ? teacher.toJSON() : null,
      },
    }).send(res);
  } catch (err) {
    next(err);
  }
};

export default getLoggedInTeacherController;
