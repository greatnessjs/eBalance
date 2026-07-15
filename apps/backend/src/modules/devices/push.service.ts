import { messaging } from "../../config/firebase";
import { devicesRepository } from "./devices.repository";

export type PushPayload = {
  title: string;
  body: string;
  data?: Record<string, string>;
};

export const pushService = {
  /**
   * Fire-and-forget by design — never throws, so callers on hot request
   * paths (SMS ingest, transaction create, budget checks) can call this
   * without awaiting or wrapping in try/catch.
   */
  async sendToUser(userId: string, payload: PushPayload): Promise<void> {
    try {
      if (!messaging) return;
      const tokens = await devicesRepository.listTokensForUser(userId);
      if (tokens.length === 0) return;

      const response = await messaging.sendEachForMulticast({
        tokens: tokens.map((t) => t.token),
        notification: { title: payload.title, body: payload.body },
        data: payload.data,
        // The v1 API defaults to "normal" delivery priority, which Android
        // may defer or drop entirely for a backgrounded/idle app — "high"
        // is required for timely, reliable delivery to a device that isn't
        // in the foreground.
        android: { priority: "high" },
        apns: { headers: { "apns-priority": "10" } },
      });

      const invalidTokens = response.responses
        .map((r, i) => (r.success ? null : tokens[i].token))
        .filter((t): t is string => Boolean(t));
      if (invalidTokens.length > 0) {
        await devicesRepository.deleteTokens(invalidTokens);
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(`pushService.sendToUser failed for user ${userId}:`, (err as Error).message);
    }
  },
};
