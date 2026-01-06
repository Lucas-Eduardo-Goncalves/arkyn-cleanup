import cron from "node-cron";
import { QueueService } from "../../infra/services/queueService";
import { listHttpTrafficsFromLastMonth } from "../../main/factories/listHttpTrafficsFromLastMonthFactory";

class ListHttpTrafficsJob {
  static start() {
    cron.schedule("0 * * * *", async () => {
      const startTime = Date.now();
      try {
        console.log(`\x1b[35mINITIALIZED\x1b[0m`);

        await QueueService.initialize();
        await listHttpTrafficsFromLastMonth.handle();
        await QueueService.disconnect();

        const timestamp = `${Date.now() - startTime}ms`;
        console.log(`\x1b[35mSENT LOGS:${timestamp}ms\x1b[0m`);
      } catch (error) {
        const timestamp = `${Date.now() - startTime}ms`;
        console.log(`\x1b[31mFAILED:${timestamp}ms\x1b[0m`);
      }
    });
  }
}

export { ListHttpTrafficsJob };
