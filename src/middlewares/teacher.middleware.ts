// import { Request, Response, NextFunction } from "express";
// import ApiError from "@/utils/apiError";
// import { User, Teacher } from "@/models";
// import { Role } from "@/enums";

// const teacherMiddleware = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const user = req.user as User;
//     if (!user) throw new ApiError({ status: 401, message: "Unauthorized" });

//     if (user.role !== Role.TEACHER) {
//       throw new ApiError({
//         status: 403,
//         message: "Access denied: Not a teacher",
//       });
//     }

//     const dbUser = await User.findByPk(user.id, { include: [Teacher] });
//     if (!dbUser) throw new ApiError({ status: 404, message: "User not found" });

//     const teacher = await Teacher.findOne({ where: { userId: dbUser.id } });
//     if (!teacher && !dbUser.profileCompleted) {
//       return res.status(302).json({ redirect: "/teacher/setup-profile" });
//     }

//     (req as any).user = dbUser;
//     next();
//   } catch (err) {
//     next(err);
//   }
// };

// export default teacherMiddleware;
