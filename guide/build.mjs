import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { parseJson, prepareGuide } from "./answers.mjs";

try {
  const { values } = parseArgs({
    options: { output: { type: "string" }, site: { type: "string" }, fragment: { type: "boolean" } },
  });
  if (!values.output) throw new Error("Usage: node guide/build.mjs [--site SITE.json] [--fragment] --output GUIDE.html");
  const site = values.site ? parseJson(readFileSync(values.site, "utf8")) : null;
  const config = prepareGuide(site);
  const builder = fileURLToPath(new URL("./vendor/guide/build.mjs", import.meta.url));
  const args = [builder, "--config", "-", "--output", resolve(values.output)];
  if (values.fragment) args.push("--fragment");
  const result = spawnSync(process.execPath, args, {
    input: JSON.stringify(config), encoding: "utf8"
  });
  if (result.error || result.status !== 0) throw result.error ?? new Error(result.stderr.trim());
  process.stdout.write(result.stdout);
} catch (error) {
  console.error("Fieldcase build · " + error.message);
  process.exitCode = 1;
}
