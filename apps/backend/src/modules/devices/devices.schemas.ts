import { z } from "zod";

export const registerDeviceBodySchema = z.object({
  token: z.string().min(1),
  platform: z.enum(["IOS", "ANDROID"]),
  timezone: z.string().min(1).optional(),
});

export type RegisterDeviceBodyInput = z.infer<typeof registerDeviceBodySchema>;
