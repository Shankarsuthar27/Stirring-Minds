import { Request, Response } from "express";
import Deal from "../models/Deal";

/**
 * GET /api/deals
 * Filters: search, category, access
 */
export async function listDeals(req: Request, res: Response) {
  const search = String(req.query.search || "").trim();
  const category = String(req.query.category || "").trim();
  const access = String(req.query.access || "").trim();

  const filter: Record<string, any> = {};

  if (category) filter.category = category;
  if (access) filter.accessLevel = access;

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { partnerName: { $regex: search, $options: "i" } },
    ];
  }

  const deals = await Deal.find(filter)
    .sort({ createdAt: -1 })
    .select("-__v");

  return res.json({ deals });
}

/**
 * GET /api/deals/:id
 */
export async function getDeal(req: Request, res: Response) {
  const { id } = req.params;

  const deal = await Deal.findById(id).select("-__v");
  if (!deal) {
    return res.status(404).json({ message: "Deal not found" });
  }

  return res.json({ deal });
}
