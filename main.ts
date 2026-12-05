import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "My context window dropped 'by' from 'ship by Friday,' and the post office won't take a whole Friday without a customs form.";
if ([...excuse].length > 200 || excuse.trim().split(/\s+/).length > 30 || /[\r\n]/.test(excuse)) {
  throw new Error("The entry must fit the contest's one-line, 30-word limit.");
}
const directory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, "entry.txt"), excuse, "utf8");
