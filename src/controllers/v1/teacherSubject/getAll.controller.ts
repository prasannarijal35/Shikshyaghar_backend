// import { Request, Response } from "express";
// import TeacherSubject from "@/models/TeacherSubject.model";
// import { ApiResponse } from "@/utils";

// const get = async (_req: Request, res: Response) => {
//   try {
//     const assignments = await TeacherSubject.findAll({
//       order: [["createdAt", "DESC"]],
//     });

//     return new ApiResponse({
//       status: 200,
//       message: "Teacher-subject assignments retrieved successfully.",
//       data: assignments,
//     }).send(res);
//   } catch (error) {
//     return new ApiResponse({
//       status: 500,
//       message: "Failed to fetch teacher-subject assignments.",
//       data: null,
//       errors: [(error as Error).message],
//     }).send(res);
//   }
// };

// export default get;
