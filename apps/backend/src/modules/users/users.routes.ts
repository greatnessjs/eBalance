import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { usersController } from "./users.controller";
import { changePasswordSchema, updateProfileSchema } from "./users.schemas";

const router = Router();

router.use(authenticate);
router.patch("/me", validate(updateProfileSchema), asyncHandler(usersController.updateMe));
router.post(
  "/me/change-password",
  validate(changePasswordSchema),
  asyncHandler(usersController.changePassword)
);

export const userRoutes = router;
