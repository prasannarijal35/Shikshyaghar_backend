export const generateFileURL = (imagePath: string | null) => {
  if (!imagePath) return null;
  // remove any leading slash to avoid double slash issues
  const cleanPath = imagePath.replace(/^\/+/, "");
  return `${process.env.APP_URL}/${cleanPath}`;
};
