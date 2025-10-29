import { body } from "express-validator";

const updateStudentValidator = [
  body("fullName")
    .optional({ checkFalsy: true })
    .isString()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Full name must be between 2 and 100 characters"),

  body("phone")
    .optional({ checkFalsy: true })
    .isString()
    .trim()
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage("Please enter a valid phone number"),

  body("gender")
    .optional({ checkFalsy: true })
    .isIn(["male", "female", "other", ""])
    .withMessage("Gender must be male, female, or other"),

  body("birthYear")
    .optional({ checkFalsy: true })
    .isInt({ min: 1900, max: new Date().getFullYear() })
    .withMessage("Please enter a valid birth year"),

  body("address")
    .optional({ checkFalsy: true })
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Address must not exceed 500 characters"),

  body("educationLevel")
    .optional({ checkFalsy: true })
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Education level must not exceed 100 characters"),

  body("bio")
    .optional({ checkFalsy: true })
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Bio must not exceed 500 characters"),

  body("gradeId")
    .optional({ checkFalsy: true })
    .isInt({ min: 1 })
    .withMessage("Grade ID must be a positive integer"),

  body("currentlyStudying")
    .optional({ checkFalsy: true })
    .isIn(["bachelor", "master", "phd", "other", ""])
    .withMessage("Invalid currently studying value"),
];

// Frontend validation helper for real-time validation
export const validateStudentData = (data: any) => {
  const errors: Record<string, string> = {};

  // Full Name validation
  if (
    data.fullName &&
    (data.fullName.length < 2 || data.fullName.length > 100)
  ) {
    errors.fullName = "Full name must be between 2 and 100 characters";
  }

  // Phone validation
  if (data.phone && !/^[\+]?[1-9][\d]{0,15}$/.test(data.phone)) {
    errors.phone = "Please enter a valid phone number";
  }

  // Birth Year validation
  if (data.birthYear) {
    const year = parseInt(data.birthYear);
    if (year < 1980 || year > new Date().getFullYear()) {
      errors.birthYear = "Please enter a valid birth year";
    }
  }

  // Address validation
  if (data.address && data.address.length > 500) {
    errors.address = "Address must not exceed 500 characters";
  }

  // Education Level validation
  if (data.educationLevel && data.educationLevel.length > 100) {
    errors.educationLevel = "Education level must not exceed 100 characters";
  }

  // Bio validation
  if (data.bio && data.bio.length > 500) {
    errors.bio = "Bio must not exceed 500 characters";
  }

  // Gender validation
  if (data.gender && !["male", "female", "other", ""].includes(data.gender)) {
    errors.gender = "Gender must be male, female, or other";
  }

  return errors;
};

export default updateStudentValidator;
