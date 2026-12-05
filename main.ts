import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "My context window dropped 'by' from 'ship by Friday,' and the post office won't take a whole Friday without a customs form.";
const directory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, "entry.txt"), excuse, "utf8");
