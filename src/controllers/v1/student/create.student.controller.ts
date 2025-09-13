// import { Request, Response, NextFunction } from "express";
// import { User, Student } from "@/models";
// import ApiResponse from "@/utils/apiResponse";
// import Role from "@/enums/role";
// import generateUniqueSlug from "@/utils/slugify";
// import sequelize from "@/config/db.config";

// const createStudentController = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   const transaction = await sequelize.transaction();

//   try {
//     const { fullName, email, password, address, educationLevel, bio, gradeId } =
//       req.body;

//     // Generate unique slug
//     const slug = await generateUniqueSlug({
//       model: User,
//       text: fullName,
//     });

//     // Create User (password hashing handled by model hook)
//     const user = await User.create(
//       {
//         fullName,
//         email,
//         password,
//         role: Role.STUDENT,
//         address,
//         slug,
//       },
//       { transaction }
//     );

//     // Create Student linked to the User
//     const student = await Student.create(
//       {
//         userId: user.id,
//         educationLevel,
//         bio,
//         gradeId,
//       },
//       { transaction }
//     );

//     await transaction.commit();

//     new ApiResponse({
//       status: 201,
//       message: "Student created successfully",
//       data: { user, student },
//     }).send(res);
//   } catch (error) {
//     await transaction.rollback();
//     next(error);
//   }
// };

// export default createStudentController;
