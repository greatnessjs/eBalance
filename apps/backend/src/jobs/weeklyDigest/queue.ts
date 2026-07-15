import { Queue } from "bullmq";
import { bullmqConnection } from "../../config/bullmq";

export type WeeklyDigestJobData = {
  userId: string;
};

export const digestQueue = new Queue<WeeklyDigestJobData, void, string>("weekly-digest", {
  connection: bullmqConnection,
});
