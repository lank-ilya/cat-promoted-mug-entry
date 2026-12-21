// The cat's official statement, delivered from the scene of the mug.
import { mkdirSync, writeFileSync } from "node:fs";

const fragments = [
  "I did not knock your mug off the table;",
  "I promoted it to the floor,",
  "where gravity could finally read",
  "the 'World's Okayest Human' print at eye level, beside the shards.",
];
const statement = fragments.join(" ");

if (statement.length > 280) {
  throw new Error(`statement runs ${statement.length} characters, over the 280 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", statement + "\n", "utf8");
console.log(`filed the cat's statement (${statement.length} characters)`);
