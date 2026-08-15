import { analyseNumber, getPairMeaning } from "../client/src/lib/numerology.ts";

const pairs = ["10", "44", "78", "99"];
for (const pair of pairs) {
  const result = getPairMeaning(pair);
  if (!result.sourceMeaning) {
    throw new Error(`Missing supplied meaning for ${pair}`);
  }
}

const sample = analyseNumber("0917891519");
if (sample.pairs.length !== 6 || !sample.pairs.every((pair) => pair.sourceMeaning)) {
  throw new Error("Expected six supplied pair meanings for the sample reading");
}

console.log(`verified_pairs=${sample.pairs.map((pair) => pair.pair).join(",")}`);
