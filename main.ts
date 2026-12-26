import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { ENTRY } from "./sentence.ts";

export function validateEntry(text: string): string {
  const sized = text.length >= 1 && text.length <= 199;
  const trailing = text !== text.trimEnd();
  if (!sized || trailing) {
    throw new Error(
      `entry must be 1-199 characters with no trailing whitespace (length ${text.length}, trailing ${trailing})`,
    );
  }
  return text;
}

export function main(): void {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const entry = validateEntry(ENTRY);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry, "utf8");
  console.log(entry.length);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}