import { test } from "node:test";
import assert from "node:assert/strict";
import { capitalize, squish, truncate } from "../src/index.js";

test("capitalize", () => {
  assert.equal(capitalize("hello"), "Hello");
  assert.equal(capitalize(""), "");
});

test("squish", () => {
  assert.equal(squish("  a   b \n c "), "a b c");
});

test("truncate", () => {
  assert.equal(truncate("hello world", 6), "hello…");
  assert.equal(truncate("hi", 6), "hi");
});
