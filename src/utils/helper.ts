import { uploadPath } from "@/middlewares/multer.middleware";

export const generateFileURL = (imagePath: string | null) => {
  if (!imagePath) return null;
  const url = `${process.env.APP_URL}/${uploadPath}/${imagePath}`;
  return url;
};
