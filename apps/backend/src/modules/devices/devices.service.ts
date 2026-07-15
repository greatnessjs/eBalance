import { usersRepository } from "../users/users.repository";
import { scheduleAllPeriodsIfMissing } from "../../jobs/expenseReminder/scheduler";
import { scheduleDigestIfMissing } from "../../jobs/weeklyDigest/scheduler";
import { devicesRepository } from "./devices.repository";
import type { RegisterDeviceBodyInput } from "./devices.schemas";

export const devicesService = {
  async register(userId: string, input: RegisterDeviceBodyInput) {
    await devicesRepository.upsertToken(userId, input.token, input.platform);
    if (input.timezone) {
      await usersRepository.updateTimezone(userId, input.timezone);
    }
    await scheduleAllPeriodsIfMissing(userId);
    await scheduleDigestIfMissing(userId);
  },

  async remove(userId: string, token: string) {
    await devicesRepository.deleteToken(userId, token);
  },
};
