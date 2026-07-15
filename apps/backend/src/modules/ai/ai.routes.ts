import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { aiController } from "./ai.controller";
import { categorizeFeedbackSchema, categorizeSchema } from "./ai.schemas";

const router = Router();

router.use(authenticate);
router.post("/categorize", validate(categorizeSchema), asyncHandler(aiController.categorize));
router.post(
  "/categorize/feedback",
  validate(categorizeFeedbackSchema),
  asyncHandler(aiController.categorizeFeedback)
);

export const aiRoutes = router;
