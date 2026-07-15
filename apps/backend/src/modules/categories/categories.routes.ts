import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler";
import { authenticate } from "../../middleware/authenticate";
import { validate } from "../../middleware/validate";
import { categoriesController } from "./categories.controller";
import { createCategorySchema, updateCategorySchema } from "./categories.schemas";

const router = Router();

router.use(authenticate);
router.get("/", asyncHandler(categoriesController.list));
router.post("/", validate(createCategorySchema), asyncHandler(categoriesController.create));
router.patch("/:id", validate(updateCategorySchema), asyncHandler(categoriesController.update));
router.delete("/:id", asyncHandler(categoriesController.archive));

export const categoryRoutes = router;
