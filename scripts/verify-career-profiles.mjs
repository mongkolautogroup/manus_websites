import { analyseNumber } from "../client/src/lib/numerology.ts";

const samples = ["0914444444", "0915656565", "0917891519"];
const profiles = samples.map((number) => {
  const analysis = analyseNumber(number);
  return `${number}:${analysis.careerProfile.lineOne}/${analysis.careerProfile.lineTwo}`;
});

if (new Set(profiles.map((item) => item.split(":")[1])).size < 3) {
  throw new Error(`Expected distinct dynamic career profiles, received ${profiles.join(" | ")}`);
}

console.log(profiles.join("\n"));
