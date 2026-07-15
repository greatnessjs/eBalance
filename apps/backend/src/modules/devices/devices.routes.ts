import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { devicesController } from "./devices.controller";
import { registerDeviceBodySchema } from "./devices.schemas";

const router = Router();

router.use(authenticate);
router.post("/", validate(registerDeviceBodySchema), asyncHandler(devicesController.register));
router.delete("/:token", asyncHandler(devicesController.remove));

export const deviceRoutes = router;
