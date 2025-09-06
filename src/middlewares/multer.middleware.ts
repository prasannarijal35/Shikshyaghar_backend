import { Request } from "express";
import ApiError from "@/utils/apiError";
import multer from "multer";
import path from "path";
import appRootPath from "app-root-path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";

export const uploadPath = "uploads";
export const uploadsDir = path.join(appRootPath.path, uploadPath);

export const multerDiskStorage = (): multer.StorageEngine => {
  return multer.diskStorage({
    destination: async function (req, file, cb) {
      try {
        if (!(await fs.promises.stat(uploadsDir).catch(() => false))) {
          await fs.promises.mkdir(uploadsDir, { recursive: true });
        }
        cb(null, uploadsDir);
      } catch (err: any) {
        cb(err.message, "");
      }
    },
    filename: function (req, file, cb) {
      try {
        const fileName = uuidv4();
        cb(null, fileName + path.extname(file.originalname));
      } catch (err: any) {
        cb(err.message, "");
      }
    },
  });
};

export const uploadImageFileMiddleware = (): multer.Multer => {
  return multer({
    storage: multerDiskStorage(),
    fileFilter: (req: Request, file: Express.Multer.File, cb) => {
      if (file.mimetype.startsWith("image")) {
        cb(null, true);
      } else {
        cb(
          new ApiError({
            status: 400,
            message: "Only images are allowed!",
            errors: [{ [file.fieldname]: "Only images are allowed!" }],
          })
        );
      }
    },
  });
};

// TypeScript-safe default export for controller
const generateFileURL = (imagePath: string | null) => {
  if (!imagePath) return null;
  return `${process.env.APP_URL}/${uploadPath}/${imagePath}`;
};

export default generateFileURL;
