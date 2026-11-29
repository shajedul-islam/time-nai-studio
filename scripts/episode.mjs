// Shared helper: resolve an episode folder from CLI args.
//   npm run render -- 001        → series "cs" (default), episode 001
//   npm run render -- cs 001     → explicit series
//   npm run render -- cs/001     → same
import fs from "node:fs";
import path from "node:path";

export const DEFAULT_SERIES = "cs";

export const resolveEpisode = (argv) => {
  const args = argv.filter(Boolean);
  let series = DEFAULT_SERIES;
  let num = args[0] ?? "";
  if (args.length >= 2) [series, num] = args;
  else if (num.includes("/")) [series, num] = num.split("/");
  const id = String(num).padStart(3, "0");
  const seriesDir = path.join("series", series);
  if (!fs.existsSync(seriesDir)) throw new Error(`No series "${series}" (expected folder ${seriesDir})`);
  const epRoot = path.join(seriesDir, "episodes");
  const dirName = fs.readdirSync(epRoot).find((d) => d.startsWith(id + "-"));
  if (!dirName) throw new Error(`No episode starting with "${id}-" in ${epRoot}`);
  const seriesConfig = JSON.parse(fs.readFileSync(path.join(seriesDir, "series.json"), "utf8"));
  return {series, id, dirName, dir: path.join(epRoot, dirName), seriesConfig, key: `${series}-${id}`};
};
