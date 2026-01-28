import { Router } from "express";
import { listDeals, getDeal } from "../controllers/deal.controller";

const router = Router();

router.get("/", (req, res, next) => listDeals(req, res).catch(next));
router.get("/:id", (req, res, next) => getDeal(req, res).catch(next));

export default router;
