// import { Request, Response } from "express";
// import TeacherSubject from "@/models/TeacherSubject.model";
// import { ApiResponse } from "@/utils";

// const remove = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;

//     const assignment = await TeacherSubject.findByPk(id);

//     if (!assignment) {
//       return new ApiResponse({
//         status: 404,
//         message: "Teacher-subject assignment not found.",
//       }).send(res);
//     }

//     await assignment.destroy();

//     return new ApiResponse({
//       status: 200,
//       message: "Teacher-subject assignment deleted successfully.",
//     }).send(res);
//   } catch (error) {
//     return new ApiResponse({
//       status: 500,
//       message: "Failed to delete assignment.",
//       data: null,
//       errors: [(error as Error).message],
//     }).send(res);
//   }
// };

// export default remove;
