// src/controllers/v1/liveClassController.ts
import { Request, Response } from "express";
import { LiveClass } from "@/models";

export const createLiveClass = async (req: Request, res: Response) => {
  try {
    const { title, zoomLink, startTime, duration, teacherSubjectId } = req.body;

    const liveClass = await LiveClass.create({
      title,
      zoomLink,
      startTime,
      duration,
      teacherSubjectId,
    });

    res.status(201).json({ status: "success", data: liveClass });
  } catch (err: any) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
