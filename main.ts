// Your Fridge's Funniest One-Line Complaint About You — make.fun entry.
// One line (<=280 chars): the fridge complains about its owner.
const LINE =
  "You open me at 2 a.m. like I might have restocked myself, then blame me for the yoghurt you bought during a different personality in March.";

if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error("entry must be one line of 1-280 characters");
}
// The brief's format is /output/entry.txt; stdout carries the same line.
try {
  const { mkdirSync, writeFileSync } = await import("node:fs");
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, LINE + "\n", "utf8");
} catch {
  // No writable output dir (local run): stdout below is the entry.
}
console.log(LINE);
