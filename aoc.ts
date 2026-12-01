#!/usr/bin/env node

import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs, styleText } from "node:util";

const TEMPLATE = `export const partOne = (input: string) => {
  return 0;
};

export const partTwo = (input: string) => {
  return 0;
};
`;

const { positionals } = parseArgs({
  args: process.argv.slice(2),
  allowPositionals: true,
});

const day = Number(positionals[0]);
const mode = positionals[1] ?? "test";

if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("usage: node aoc.ts <day 1-25> [test|real]");
  process.exit(1);
}
if (mode !== "test" && mode !== "real") {
  console.error(`usage: node aoc.ts <day 1-25> [test|real] (got "${mode}")`);
  process.exit(1);
}

const dir = String(day).padStart(2, "0");
const dayDir = join(import.meta.dirname, dir);

await mkdir(dayDir, { recursive: true });
const files = { "input.txt": "", "test.txt": "", "solution.ts": TEMPLATE };
const created = [];
for (const [name, contents] of Object.entries(files)) {
  try {
    await writeFile(join(dayDir, name), contents, { flag: "wx" });
    created.push(name);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
  }
}
if (created.length > 0) {
  const paths = created.map((name) => join(dir, name)).join(", ");
  console.error(styleText("dim", `created ${paths}`));
}
if (created.includes("solution.ts")) {
  spawn("zed-preview", [join(dayDir, "solution.ts")], { stdio: "inherit" });
}

const inputFile = mode === "real" ? "input.txt" : "test.txt";
const [input, { partOne, partTwo }] = await Promise.all([
  readFile(join(dayDir, inputFile), "utf8"),
  import(`./${dir}/solution.ts`),
]);

const run = async (solve: (input: string) => number | Promise<number>) => {
  const start = performance.now();
  const result = await solve(input);
  return { result, ms: performance.now() - start };
};

const timeUnits = [
  { max: 1e-3, factor: 1e6, unit: "nanosecond" },
  { max: 1, factor: 1e3, unit: "microsecond" },
  { max: 1e3, factor: 1, unit: "millisecond" },
  { max: Infinity, factor: 1e-3, unit: "second" },
] as const;

const formatTime = (ms: number) => {
  const { factor, unit } = timeUnits.find(({ max }) => ms < max) ?? timeUnits[3];
  return new Intl.NumberFormat("en", {
    style: "unit",
    unit,
    unitDisplay: "narrow",
    maximumFractionDigits: 2,
  }).format(ms * factor);
};

console.log(styleText("bold", `Day ${dir}`), styleText("dim", `(${mode})`));
process.stdout.write("");

const one = await run(partOne);
const oneTime = styleText("dim", formatTime(one.ms));
console.log(`Part one: ${styleText("green", `${one.result}`)} (${oneTime})`);
process.stdout.write("");

const two = await run(partTwo);
const twoTime = styleText("dim", formatTime(two.ms));
console.log(`Part two: ${styleText("green", `${two.result}`)} (${twoTime})`);
process.stdout.write("");
