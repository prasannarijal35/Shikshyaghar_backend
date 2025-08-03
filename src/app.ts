
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
// import helmet from "helmet"; // optional but recommended
// import morgan from "morgan"; // optional logger
import V1Routes from "@/routes/v1";
import { uploadsDir } from "@/middlewares/multer.middleware";
import ApiError from "./utils/apiError";
import { errorHandlerMiddleware } from "./middlewares";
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

// // Security headers
// app.use(helmet());

// // Request logging
// app.use(morgan("dev"));

app.use(
  cors({
    origin: ["http://localhost:3000", "http://192.168.1.100:8080"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(uploadsDir));

app.get("/", (req: Request, res: Response) => {
  res.json({ status: "success", message: "API is running" });
});

app.use("/api/v1", V1Routes);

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

app.use(errorHandlerMiddleware);

export default app;
