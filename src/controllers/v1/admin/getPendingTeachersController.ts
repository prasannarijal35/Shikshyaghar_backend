// controllers/v1/admin/getPendingTeachersController.ts
import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";

const getPendingTeachersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const pendingTeachers = await User.findAll({
      where: { role: "teacher" },
      attributes: { exclude: ["password"] },
      include: [
        {
          model: Teacher,
          as: "teacher",
          where: { status: "PENDING" },
          attributes: [
            "id",
            "bio",
            "experience",
            "availability",
            "qualification",
            "profilePicture",
            "documentUrl",
            "status",
            "createdAt",
          ],
        },
      ],
    });

    new ApiResponse({
      status: 200,
      message: "Pending teachers fetched successfully",
      data: pendingTeachers,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getPendingTeachersController;
