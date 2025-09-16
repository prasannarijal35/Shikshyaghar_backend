import { RequestHandler, Request } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import appRootPath from "app-root-path";
import { v4 as uuidv4 } from "uuid";
import ApiError from "@/utils/apiError";

// Paths
export const uploadPath = "uploads";
export const uploadsDir = path.join(appRootPath.path, uploadPath);

// Multer storage engine
const multerDiskStorage = (): multer.StorageEngine => {
  return multer.diskStorage({
    destination: async (req, file, cb) => {
      try {
        // Create uploads directory if it doesn't exist
        if (!(await fs.promises.stat(uploadsDir).catch(() => false))) {
          await fs.promises.mkdir(uploadsDir, { recursive: true });
        }
        cb(null, uploadsDir);
      } catch (err: any) {
        cb(err, "");
      }
    },
    filename: (req, file, cb) => {
      const fileName = uuidv4();
      cb(null, fileName + path.extname(file.originalname));
    },
  });
};

// Generate accessible file URL
export const generateFileURL = (filename: string | null) => {
  if (!filename) return undefined;
  return `${process.env.APP_URL}/${uploadPath}/${filename}`;
};

// --- Teacher file upload (profile picture + document) ---
export const uploadTeacherFiles = multer({
  storage: multerDiskStorage(),
  fileFilter: (req: Request, file: Express.Multer.File, cb) => {
    const allowedMimes = [
      "image/png",
      "image/jpg",
      "image/jpeg",
      "application/pdf",
    ];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new ApiError({
          status: 400,
          message: "Only images and PDF files are allowed!",
          errors: [{ [file.fieldname]: "Invalid file type" }],
        }) as any
      );
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

// --- Blog image upload (single file) ---
export const uploadBlogImage = (fieldName: string): RequestHandler => {
  return multer({
    storage: multerDiskStorage(),
    fileFilter: (req, file, cb) => {
      const allowedMimes = ["image/png", "image/jpg", "image/jpeg"];
      if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(
          new ApiError({
            status: 400,
            message: "Only JPG/PNG images are allowed!",
            errors: [{ [file.fieldname]: "Invalid file type" }],
          }) as any
        );
      }
    },
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  }).single(fieldName); // Multer single file
};

// --- Student file upload (single profile picture) ---
export const uploadStudentProfile = multer({
  storage: multerDiskStorage(),
  fileFilter: (req: Request, file: Express.Multer.File, cb) => {
    const allowedMimes = ["image/png", "image/jpg", "image/jpeg"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new ApiError({
          status: 400,
          message: "Only JPG/PNG images are allowed for profile picture!",
          errors: [{ [file.fieldname]: "Invalid file type" }],
        }) as any
      );
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

export default uploadBlogImage;
