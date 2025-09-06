import { query, ValidationChain } from "express-validator";
import { ClassStatus } from "@/enums";

export const getAllLiveClassesValidation: ValidationChain[] = [
  query("grade").optional().isString().withMessage("Grade must be a string"),

  query("status")
    .optional()
    .isIn(Object.values(ClassStatus))
    .withMessage(
      `Status must be one of: ${Object.values(ClassStatus).join(", ")}`
    ),

  query("sortBy")
    .optional()
    .isIn(["grade", "startTime", "status"])
    .withMessage("sortBy must be 'grade', 'startTime' or 'status'"),
];
