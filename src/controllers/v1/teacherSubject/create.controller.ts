// import { Request, Response } from "express";
// import TeacherSubject from "@/models/TeacherSubject.model";
// import { ApiResponse } from "@/utils";

// const create = async (req: Request, res: Response) => {
//   try {
//     const { teacherId, subjectId } = req.body;

//     if (!teacherId || !subjectId) {
//       return new ApiResponse({
//         status: 400,
//         message: "teacherId and subjectId are required.",
//       }).send(res);
//     }

//     const exists = await TeacherSubject.findOne({
//       where: { teacherId, subjectId },
//     });

//     if (exists) {
//       return new ApiResponse({
//         status: 409,
//         message: "This teacher-subject assignment already exists.",
//       }).send(res);
//     }

//     const assignment = await TeacherSubject.create({ teacherId, subjectId });

//     return new ApiResponse({
//       status: 201,
//       message: "Teacher assigned to subject successfully.",
//       data: assignment,
//     }).send(res);
//   } catch (error) {
//     return new ApiResponse({
//       status: 500,
//       message: "Failed to create teacher-subject assignment.",
//       data: null,
//       errors: [(error as Error).message],
//     }).send(res);
//   }
// };

// export default create;
