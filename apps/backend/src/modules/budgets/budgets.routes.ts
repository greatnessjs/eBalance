import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { budgetsController } from "./budgets.controller";
import { listBudgetsQuerySchema, upsertBudgetBodySchema } from "./budgets.schemas";

const router = Router();

router.use(authenticate);
router.get("/", validate(listBudgetsQuerySchema, "query"), asyncHandler(budgetsController.list));
router.put("/:categoryId", validate(upsertBudgetBodySchema), asyncHandler(budgetsController.upsert));
router.delete("/:id", asyncHandler(budgetsController.remove));
router.get("/:id/notifications", asyncHandler(budgetsController.listNotifications));

export const budgetRoutes = router;
