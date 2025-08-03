// import { Request, Response } from "express";
// import TeacherSubject from "@/models/TeacherSubject.model";
// import { ApiResponse } from "@/utils";
// import { Op } from "sequelize";

// const update = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const { teacherId, subjectId } = req.body;

//     if (!teacherId || !subjectId) {
//       return new ApiResponse({
//         status: 400,
//         message: "teacherId and subjectId are required.",
//       }).send(res);
//     }

//     const assignment = await TeacherSubject.findByPk(id);

//     if (!assignment) {
//       return new ApiResponse({
//         status: 404,
//         message: "Teacher-subject assignment not found.",
//       }).send(res);
//     }

//     const duplicate = await TeacherSubject.findOne({
//       where: {
//         teacherId,
//         subjectId,
//         id: { [Op.ne]: id },
//       },
//     });

//     if (duplicate) {
//       return new ApiResponse({
//         status: 409,
//         message:
//           "Another assignment with same teacherId and subjectId already exists.",
//       }).send(res);
//     }

//     assignment.teacherId = teacherId;
//     assignment.subjectId = subjectId;
//     await assignment.save();

//     return new ApiResponse({
//       status: 200,
//       message: "Teacher-subject assignment updated successfully.",
//       data: assignment,
//     }).send(res);
//   } catch (error) {
//     return new ApiResponse({
//       status: 500,
//       message: "Failed to update assignment.",
//       data: null,
//       errors: [(error as Error).message],
//     }).send(res);
//   }
// };

// export default update;
