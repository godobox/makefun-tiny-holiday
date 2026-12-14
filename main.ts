import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE = "Eat the Last Slice Without Asking Day";
const FILES = ["entry.txt", "line.txt"] as const;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return resolve(fromEnv && fromEnv.trim() !== "" ? fromEnv : process.cwd());
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`Line must be 1-199 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no line breaks.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  const contents = `${LINE}\n`;
  for (const name of FILES) {
    writeFileSync(join(dir, name), contents, "utf8");
  }
}

function checkEntry(dir: string): void {
  const expected = `${LINE}\n`;
  for (const name of FILES) {
    const actual = readFileSync(join(dir, name), "utf8");
    if (actual !== expected) {
      throw new Error(
        `${name} does not match the expected contents: ${JSON.stringify(actual)}`,
      );
    }
  }
}

function main(): void {
  validate(LINE);

  const args = process.argv.slice(2);
  const unknown = args.filter((arg) => arg !== "--check");
  if (unknown.length > 0) {
    throw new Error(
      `Unknown argument(s): ${unknown.join(", ")}. Usage: node main.ts [--check]`,
    );
  }

  const dir = outputDir();
  const check = args.includes("--check");

  if (check) {
    checkEntry(dir);
    console.log(`Check passed: entry.txt and line.txt match in ${dir}`);
  } else {
    writeEntry(dir);
    // Verify what was just written, so a silent partial write cannot pass.
    checkEntry(dir);
    console.log(`Wrote entry.txt and line.txt to ${dir}`);
  }

  console.log(LINE);
  console.log(`${LINE.length} characters`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
