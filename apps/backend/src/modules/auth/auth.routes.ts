import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { rateLimiter } from "../../middleware/rateLimiter";
import { validate } from "../../middleware/validate";
import { authController } from "./auth.controller";
import { loginSchema, logoutSchema, refreshSchema, registerSchema } from "./auth.schemas";

const router = Router();

const authRateLimiter = rateLimiter({
  windowMs: 60_000,
  max: 5,
  keyPrefix: "auth",
  keyGenerator: (req) => `${req.ip}:${req.body?.email ?? "unknown"}`,
});

router.post("/register", asyncHandler(authRateLimiter), validate(registerSchema), asyncHandler(authController.register));
router.post("/login", asyncHandler(authRateLimiter), validate(loginSchema), asyncHandler(authController.login));
router.post("/refresh", validate(refreshSchema), asyncHandler(authController.refresh));
router.post("/logout", validate(logoutSchema), asyncHandler(authController.logout));
router.post("/logout-all", authenticate, asyncHandler(authController.logoutAll));
router.get("/me", authenticate, asyncHandler(authController.me));

export const authRoutes = router;
