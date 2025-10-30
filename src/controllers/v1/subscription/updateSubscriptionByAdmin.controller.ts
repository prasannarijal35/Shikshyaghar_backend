import { Request, Response, NextFunction } from "express";
import { Subscription } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";
import { JwtUser } from "@/types/express";

type AuthenticatedRequest = Request & { user?: JwtUser };

const updateSubscriptionByAnyUser = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ error: "Unauthorized" });

    const { id } = req.params;
    const { status } = req.body;

    // Fetch subscription
    const subscription = await Subscription.findByPk(id);
    if (!subscription)
      return res.status(404).json({ error: "Subscription not found" });

    if (status && Object.values(SubscriptionStatus).includes(status)) {
      subscription.status = status;
    }

    // ✅ Important: await save!
    await subscription.save();

    res.status(200).json({
      message: "Subscription updated successfully",
      subscription,
    });
  } catch (error) {
    console.error("Update subscription error:", error);
    next(error);
  }
};

export default updateSubscriptionByAnyUser;
