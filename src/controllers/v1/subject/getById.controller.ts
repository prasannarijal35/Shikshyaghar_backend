import { Subject } from "@/models";
import { ApiError } from "@/utils";
import ApiResponse from "@/utils/apiResponse";
import { Request, Response } from "express";

const getById = async (req: Request, res: Response) => {
  const { id } = req.params;

  const student = await Subject.findOne({
    where: { id },
  });

  if (!student) {
    throw new ApiError({
      status: 404,
      message: "Subject not found.",
    });
  }

  new ApiResponse({
    status: 200,
    message: "Subject retrieved successfully.",
    data: student,
  }).send(res);
};

export default getById;
