import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(1).max(60),
  icon: z.string().max(60).optional(),
  color: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "color must be a hex value like #1F6F54")
    .optional(),
  type: z.enum(["EXPENSE", "INCOME", "TRANSFER"]).default("EXPENSE"),
});

export const updateCategorySchema = z.object({
  name: z.string().min(1).max(60).optional(),
  icon: z.string().max(60).optional(),
  color: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .optional(),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
