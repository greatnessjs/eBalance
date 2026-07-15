import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { analyticsController } from "./analytics.controller";
import { categoryBreakdownQuerySchema, spendingTrendQuerySchema } from "./analytics.schemas";

const router = Router();

router.use(authenticate);
router.get(
  "/category-breakdown",
  validate(categoryBreakdownQuerySchema, "query"),
  asyncHandler(analyticsController.categoryBreakdown)
);
router.get("/trend", validate(spendingTrendQuerySchema, "query"), asyncHandler(analyticsController.spendingTrend));

export const analyticsRoutes = router;
