//src/types/express/index.d.ts
import { Role } from "@/enums";
export interface JwtUser {
  id: number;
  role: Role;
  teacherId?:number;
}

declare module "express-serve-static-core" {
  interface Request {
    user?: JwtUser;
    email?: string;
  }
}
