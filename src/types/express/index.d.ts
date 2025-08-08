// src/@types/express/index.d.ts
import { User } from "@/models";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}
