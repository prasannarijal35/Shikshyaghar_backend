import { Request, Response, NextFunction } from "express";
import { User, Teacher } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import sequelize from "@/config/db.config";

const setupTeacherProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const transaction = await sequelize.transaction();
  try {
    const user = req.user as User;
    if (!user) throw new Error("Unauthorized");

    const { bio, experience, availability, qualification, documentUrl } =
      req.body;

    let teacher = await Teacher.findOne({ where: { userId: user.id } });
    if (teacher) {
      teacher.bio = bio || teacher.bio;
      teacher.experience = experience ?? teacher.experience;
      teacher.availability = availability || teacher.availability;
      teacher.qualification = qualification || teacher.qualification;
      teacher.documentUrl = documentUrl || teacher.documentUrl;
      await teacher.save({ transaction });
    } else {
      teacher = await Teacher.create(
        {
          userId: user.id,
          bio,
          experience,
          availability,
          qualification,
          documentUrl,
        },
        { transaction }
      );
    }

    user.profileCompleted = true;
    await user.save({ transaction });

    await transaction.commit();

    new ApiResponse({
      status: 200,
      message: "Teacher profile setup completed successfully",
      data: { user, teacher },
    }).send(res);
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

export default setupTeacherProfileController;
