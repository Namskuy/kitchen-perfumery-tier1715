// Kitchen Perfumery tier-check rebuild: dense 30g recipe, 795 chars.
// Writes exactly one entry.txt; never chmod the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `La Vie Est Belle-inspired EdP 30g/20%: 6g oils+24g perfumer alcohol; gloves/ventilate/no flame; IFRA/SDS check. TOP blackcurrant .4g, pear .6g; HEART iris .9g, jasmine .7g, orange blossom .6g; BASE praline 1.2g, vanilla .8g, patchouli .4g, tonka bean .4g (1+2.2+2.8=6g).
Tare amber bottle (.1g scale); BASE>HEART, re-tare each, +alcohol, shake 30s, dark 14d/shake daily wk1; d14 add TOP (bright fruit), dark 7d. Blotter d7/14/21: ready: alcohol bite gone, fruit>powdery iris>praline-vanilla holds 4h. Cloudy/crystals: 40C bath 10min+shake; else chill+coffee-filter. Rescue (oils=6g): sweet praline-.2/iris+.2; powdery iris-.2/pear+.2; muddy patchouli-.1/blossom+.1; flat pear+.1/vanilla-.1. Wear 2 sprays/15cm, don't rub.
Patch test on inner elbow for 24 hours; do not use if irritation appears.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
