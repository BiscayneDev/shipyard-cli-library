// @pinpoint parseGoModulePath
// @sources npm/src/registry.ts
import assert from "node:assert/strict";
import {parseGoModulePath} from "../npm/src/registry.ts";

// Regression: Indented, quoted, with comment
assert.equal(parseGoModulePath('  module "example.org/demo" // app'), "example.org/demo", "PINPOINT_REGRESSION");
// Bare path, no indent, no comment
assert.equal(parseGoModulePath('module github.com/example/project'), "github.com/example/project");
// Quoted, no indent, no comment
assert.equal(parseGoModulePath('module "test.org/foo-bar"'), "test.org/foo-bar");
// Quoted, Windows CRLF
assert.equal(parseGoModulePath('  module "org/zzz" // some\r\n'), "org/zzz");
// Malformed: unmatched quote
assert.equal(parseGoModulePath('  module "org/zzz // bad'), null);
// Malformed: inner quote
assert.equal(parseGoModulePath('  module "org/zz"z"'), null);
// Malformed: closing quote only
assert.equal(parseGoModulePath('  module org/zz"'), null);
// Malformed: missing module declaration
assert.equal(parseGoModulePath('require github.com/foo/bar'), null);
