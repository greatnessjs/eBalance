import { devicesRepository } from "../../modules/devices/devices.repository";
import { scheduleDigestIfMissing } from "./scheduler";

export async function reconcileDigestSchedules() {
  const rows = await devicesRepository.listUserIdsWithTokens();
  await Promise.all(rows.map((row) => scheduleDigestIfMissing(row.userId)));
}
