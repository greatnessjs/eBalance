import { devicesRepository } from "../../modules/devices/devices.repository";
import { scheduleAllPeriodsIfMissing } from "./scheduler";

export async function reconcileReminderSchedules() {
  const rows = await devicesRepository.listUserIdsWithTokens();
  await Promise.all(rows.map((row) => scheduleAllPeriodsIfMissing(row.userId)));
}
