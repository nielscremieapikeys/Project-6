import {writeFileSync} from "node:fs";
import {render} from "../parts/128-cpu-preview.mjs";
writeFileSync(new URL("./128-comparison.svg",import.meta.url),render().svg);
