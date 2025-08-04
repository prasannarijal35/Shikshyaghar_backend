// import { Request, Response, NextFunction } from "express";
// import { User } from "@/models";
// import ApiResponse from "@/utils/apiResponse";
// import ApiError from "@/utils/apiError";

// const updateUserController = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const user = await User.findByPk(req.params.id);
//     if (!user) {
//       throw new ApiError({ status: 404, message: "User not found" });
//     }

//     await user.update(req.body);

//     new ApiResponse({
//       message: "User updated successfully",
//       data: user,
//     }).send(res);
//   } catch (error) {
//     next(error);
//   }
// };

// export default updateUserController;

import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const updateUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      throw new ApiError({ status: 404, message: "User not found" });
    }

    // Only allow updating certain fields
    const allowedFields = ["role", "fullName", "email", "password", "address"];
    const updates: Partial<typeof req.body> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    await user.update(updates);

    // Fetch updated user excluding password
    const updatedUser = await User.findByPk(req.params.id, {
      attributes: { exclude: ["password"] },
    });

    new ApiResponse({
      message: "User updated successfully",
      data: updatedUser,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default updateUserController;
