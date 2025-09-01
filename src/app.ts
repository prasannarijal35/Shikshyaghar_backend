// src/app.ts

import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
// import helmet from "helmet"; // optional but recommended
// import morgan from "morgan"; // optional logger
import V1Routes from "@/routes/v1";
import { uploadsDir } from "@/middlewares/multer.middleware";
import ApiError from "./utils/apiError";
import { errorHandlerMiddleware } from "./middlewares";
// No need to import `json` and `urlencoded` directly if you use `express.json()` and `express.urlencoded()`
import dotenv from "dotenv";
dotenv.config();

console.log("JWT_SECRET starts with:", process.env.JWT_SECRET?.slice(0, 10));

const app = express();

// Configure CORS - Do this only once
app.use(
  cors({
    origin: ["http://localhost:3000", "http://192.168.1.100:8080"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Body parsing middleware - Do this only once
app.use(express.json()); // Parses JSON bodies
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded bodies

// serve static files
app.use("/uploads", express.static(uploadsDir));

// Root API endpoint for testing
app.get("/", (req: Request, res: Response) => {
  res.json({ status: "success", message: "API is running" });
});

// Main API routes
app.use("/api/v1", V1Routes);

// Catch-all for 404 Not Found errors - This should be after all valid routes
app.use((req: Request, res: Response, next: NextFunction) => {
  next(
    new ApiError({
      status: 404,
      message: "Not Found",
      errors: [
        {
          message: `Cannot ${req.method} ${req.originalUrl}`,
        },
      ],
    })
  );
});

// Global error handler - This should be the very last middleware
app.use(errorHandlerMiddleware);

// Optional security headers and logging (uncomment if needed)
// app.use(helmet());
// app.use(morgan("dev"));

export default app;
