import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import dealRoutes from "./routes/deal.routes";
import claimRoutes from "./routes/claim.routes";
import { notFound, errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/deals", dealRoutes);
app.use("/api/claims", claimRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
