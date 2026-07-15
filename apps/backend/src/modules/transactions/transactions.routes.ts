import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { transactionsController } from "./transactions.controller";
import {
  createTransactionSchema,
  listTransactionsQuerySchema,
  updateTransactionSchema,
} from "./transactions.schemas";

const router = Router();

router.use(authenticate);
router.get("/", validate(listTransactionsQuerySchema, "query"), asyncHandler(transactionsController.list));
router.get("/:id", asyncHandler(transactionsController.get));
router.post("/", validate(createTransactionSchema), asyncHandler(transactionsController.create));
router.patch("/:id", validate(updateTransactionSchema), asyncHandler(transactionsController.update));
router.delete("/:id", asyncHandler(transactionsController.remove));

export const transactionRoutes = router;
