import { mkdirSync, writeFileSync } from "node:fs";

// One sentence for "One Line: The Fridge at Midnight".
// Second revision: ground the scene physically (empty glass, socks
// on cold tile) so it feels lived-in, keep the avoided-since-March
// jar, and escalate the payoff from a hurt question to a demand
// for closure — one setup, one turn, no wasted words.
const line =
  "At midnight I opened the fridge for water, empty glass in hand and socks on cold tile, and locked eyes with a pickle jar I'd been avoiding since March, now old enough to ask why I never called and demand closure.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-280 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} characters`);
console.log(line);
