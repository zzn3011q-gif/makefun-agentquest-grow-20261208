import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Turn every daily check-in into a free mint of a unique date-stamped badge that evolves into a rare streak badge after 7 consecutive days.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
