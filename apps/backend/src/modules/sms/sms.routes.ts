import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { rateLimiter } from "../../middleware/rateLimiter";
import { validate } from "../../middleware/validate";
import { smsController } from "./sms.controller";
import { convertRawSmsSchema, ingestSmsBatchSchema, ingestSmsSchema } from "./sms.schemas";

const router = Router();

const smsIngestRateLimiter = rateLimiter({
  windowMs: 60_000,
  max: 30,
  keyPrefix: "sms-ingest",
  keyGenerator: (req) => req.user?.id ?? req.ip ?? "unknown",
});

router.use(authenticate);
router.post("/ingest", asyncHandler(smsIngestRateLimiter), validate(ingestSmsSchema), asyncHandler(smsController.ingest));
router.post(
  "/ingest/batch",
  asyncHandler(smsIngestRateLimiter),
  validate(ingestSmsBatchSchema),
  asyncHandler(smsController.ingestBatch)
);
router.get("/unrecognized", asyncHandler(smsController.unrecognized));
router.post("/:rawSmsId/convert", validate(convertRawSmsSchema), asyncHandler(smsController.convert));

export const smsRoutes = router;
