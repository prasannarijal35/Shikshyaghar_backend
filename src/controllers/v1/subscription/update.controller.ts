import { Request, Response } from "express";
import { Subscription } from "@/models";

const updateSubscription = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // subscription ID to update
    const { startDate, duration, status } = req.body;

    // Find existing subscription
    const subscription = await Subscription.findByPk(id);
    if (!subscription) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    // Update fields if provided
    if (startDate) {
      subscription.startDate = new Date(startDate);
    }
    if (duration) {
      subscription.duration = Number(duration);
    }
    if (status) {
      if (status !== "active" && status !== "expired") {
        return res.status(400).json({ message: "Invalid status value" });
      }
      subscription.status = status;
    }

    // Recalculate endDate if startDate or duration changed
    if (startDate || duration) {
      const start = subscription.startDate;
      const dur = subscription.duration;
      const end = new Date(start);
      end.setDate(start.getDate() + dur);
      subscription.endDate = end;
    }

    await subscription.save();

    return res.status(200).json({
      message: "Subscription updated successfully",
      subscription,
    });
  } catch (error) {
    console.error("Update subscription error:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};
export default updateSubscription;
