/**
 * Local generation worker. Drains queued jobs in a loop. In production this is
 * handled by the Vercel Cron hitting /api/jobs/process, but locally you can run
 * `npm run worker` to process jobs continuously.
 */
import { processQueued } from "../src/lib/jobs";

const INTERVAL_MS = 4000;

async function loop() {
  // eslint-disable-next-line no-constant-condition
  while (true) {
    try {
      const { processed } = await processQueued(5);
      if (processed > 0) console.log(`[worker] processed ${processed} job(s)`);
    } catch (e) {
      console.error("[worker] error", e);
    }
    await new Promise((r) => setTimeout(r, INTERVAL_MS));
  }
}

loop();
