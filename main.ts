const LINE = "You call it 'checking your phone'; I call it guarding your lap. The second I settle, you answer it — and you leave me holding a cold couch.";

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const file = "/output/entry.txt";
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, LINE, "utf8");