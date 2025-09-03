import { Request, Response, NextFunction } from "express";
import { User, Student, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const deleteUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [Student, Teacher],
    });
    if (!user) {
      throw new ApiError({ status: 404, message: "User not found" });
    }

    // Delete associated Student or Teacher records if they exist
    if (user.student) {
      await user.student.destroy();
    }
    if (user.teacher) {
      await user.teacher.destroy();
    }

    // Delete the user
    await user.destroy();

    new ApiResponse({
      status: 200,
      message: "User and related records deleted successfully",
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default deleteUserController;
