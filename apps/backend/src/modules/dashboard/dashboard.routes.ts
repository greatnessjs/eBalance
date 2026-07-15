import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { dashboardController } from "./dashboard.controller";
import { dashboardSummaryQuerySchema, healthScoreHistoryQuerySchema } from "./dashboard.schemas";

const router = Router();

router.use(authenticate);
router.get("/summary", validate(dashboardSummaryQuerySchema, "query"), asyncHandler(dashboardController.summary));
router.get(
  "/health-score/history",
  validate(healthScoreHistoryQuerySchema, "query"),
  asyncHandler(dashboardController.healthScoreHistory)
);

export const dashboardRoutes = router;
