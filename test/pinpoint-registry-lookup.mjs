// @pinpoint lookupByName
// @sources npm/src/registry.ts
import assert from "node:assert/strict";
import { lookupByName } from "../npm/src/registry.ts";

const registry = {
  schema_version: 2,
  entries: [
    {
      name: "espn",
      api: "sports",
      path: "sports/espn",
      category: "sports",
      description: "Demo"
    }
  ]
};

// Fails without trim; should pass after fix
assert.equal(lookupByName(registry, "  pp-ESPN  ")?.name, "espn", "PINPOINT_REGRESSION");

// Padded suffix and prefix
assert.equal(lookupByName(registry, " ESPN-pp-cli ")?.name, "espn", "PINPOINT_REGRESSION");

// API alias with padding
assert.equal(lookupByName(registry, "  sports ")?.name, "espn", "PINPOINT_REGRESSION");

// Direct, no padding
assert.equal(lookupByName(registry, "espn")?.name, "espn");

// Unknown
assert.equal(lookupByName(registry, "notfound"), null);

// Whitespace-only input
assert.equal(lookupByName(registry, "   "), null);
