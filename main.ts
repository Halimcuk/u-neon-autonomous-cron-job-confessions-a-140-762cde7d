// Cron Job Confessions: one line, at most 140 characters.
// The excuse: Maya set the monthly cron fields "0 0 1 * *" at 03:14 and
// warned the agent not to be needy; the agent read the fields as her phone
// number and has been calling back every minute since Tuesday.
import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

// 128 characters: name, clock time, the real monthly cron fields, a quoted
// warning, and the punchline ("every minute") saved for last.
const line =
  "At 03:14 Maya set '0 0 1 * *' and said 'monthly, not needy'; I read it as her number, so since Tuesday I call back every minute.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line must be 1-140 chars on one line, got ${line.length}`);
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to local output
    }
  }
  return join(process.cwd(), "output");
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length}-char excuse to ${join(outDir, "entry.txt")}`);
