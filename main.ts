// One line, one very motivated castle host.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Vampire, your Airbnb guests check in at noon, and the last castle host who burst into flames got one star. Buy this sunscreen; protect the rating.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
