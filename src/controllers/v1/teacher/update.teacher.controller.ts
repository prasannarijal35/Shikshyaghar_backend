import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import generateUniqueSlug from "@/utils/slugify";
import Role from "@/enums/role";

const updateTeacherController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;

    // Fetch teacher user with role check
    const teacherUser = await User.findOne({
      where: { id, role: Role.TEACHER },
    });

    if (!teacherUser) {
      return next(new ApiError({ status: 404, message: "Teacher not found" }));
    }

    // Slug update if fullName is changing
    let slug = teacherUser.slug;
    if (req.body.fullName && req.body.fullName !== teacherUser.fullName) {
      slug = await generateUniqueSlug({
        model: User,
        text: req.body.fullName,
        id: teacherUser.id,
      });
    }

    // Update user data
    await teacherUser.update({
      ...req.body,
      role: Role.TEACHER, // Reinforce role to avoid unauthorized changes
      slug,
    });

    // Fetch updated teacher user with relation and exclude password
    const updatedTeacher = await User.findOne({
      where: { id, role: Role.TEACHER },
      attributes: { exclude: ["password"] },
      include: [{ model: Teacher, as: "teacher" }],
    });

    new ApiResponse({
      status: 200,
      message: "Teacher updated successfully",
      data: updatedTeacher,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default updateTeacherController;
