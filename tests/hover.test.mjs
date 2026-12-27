// Run: node tests/hover.test.mjs   (hovering "Things I like" must not name a sphere that does not exist; FEGI-160)
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const input = readFileSync(new URL("../js/input.js", import.meta.url), "utf8");
assert.match(input, /menuSection\.thing \? null/);
