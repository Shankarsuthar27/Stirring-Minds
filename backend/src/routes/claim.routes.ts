import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import { claimDeal, myClaims } from "../controllers/claim.controller";

const router = Router();

router.post("/", requireAuth, (req, res, next) => claimDeal(req, res).catch(next));
router.get("/me", requireAuth, (req, res, next) => myClaims(req, res).catch(next));

export default router;
