import { Request, Response } from "express";
import Claim from "../models/Claim";
import Deal from "../models/Deal";
import User from "../models/User";
import { HttpError } from "../utils/httpError";

export async function claimDeal(req: Request, res: Response) {
  const userId = req.userId;
  if (!userId) throw new HttpError(401, "Unauthorized");

  const { dealId } = (req.body ?? {}) as { dealId?: string };
  if (!dealId) throw new HttpError(400, "dealId required");

  const [user, deal] = await Promise.all([
    User.findById(userId).select("_id isVerified"),
    Deal.findById(dealId).select("_id accessLevel title")
  ]);

  if (!user) throw new HttpError(401, "Unauthorized");
  if (!deal) throw new HttpError(404, "Deal not found");

  if (deal.accessLevel === "locked" && !user.isVerified) {
    throw new HttpError(403, "Verification required to claim this deal");
  }

  try {
    const claim = await Claim.create({ userId: user._id, dealId: deal._id, status: "pending" });
    return res.status(201).json({ claim });
  } catch (e: any) {
   
    if (e?.code === 11000) throw new HttpError(409, "You already claimed this deal");
    throw e;
  }
}

export async function myClaims(req: Request, res: Response) {
  const userId = req.userId;
  if (!userId) throw new HttpError(401, "Unauthorized");

  const claims = await Claim.find({ userId })
    .populate("dealId", "title partnerName category accessLevel")
    .sort({ createdAt: -1 });

  return res.json({ claims });
}
