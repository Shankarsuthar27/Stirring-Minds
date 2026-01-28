import { Router } from "express";
import { register, login, me } from "../controllers/auth.controller";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

router.post("/register", (req, res, next) => register(req, res).catch(next));
router.post("/login", (req, res, next) => login(req, res).catch(next));
router.get("/me", requireAuth, (req, res, next) => me(req, res).catch(next));

export default router;
