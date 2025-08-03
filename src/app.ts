import express, { json, urlencoded } from "express";
import V1Routes from "@/routes/v1";
import cors from "cors";

import { Request, Response } from "express";
import ApiError from "./utils/apiError";
import { uploadsDir } from "./middlewares/multer.middleware";
import { errorHandlerMiddleware } from "./middlewares";
const app = express();
app.use(
  cors({
    origin: ["http://localhost:3000", "http://192.168.1.100:8080"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(json());
app.use(urlencoded({ extended: true }));

// serve static files
app.use("/uploads", express.static(uploadsDir));

app.use("/api/v1", V1Routes);

app.use((req: Request, res: Response) => {
  throw new ApiError({
    status: 404,
    message: "Not Found",
    errors: [
      {
        message: `Cannot ${req.method} ${req.originalUrl}`,
      },
    ],
  });
});

// Global error handler
app.use(errorHandlerMiddleware);

export default app;
