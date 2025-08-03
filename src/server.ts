import "module-alias/register";

import app from "@/app";

import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "@/config/db.config";

const PORT = process.env.PORT || 8080;

app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});
