import test from "node:test";
import assert from "node:assert/strict";
import { ANATOMY_CC_DIAGRAMS, getCreativeCommonsAnatomyDiagrams } from "../src/components/CreativeCommonsAnatomyGallery";

test("every external Anatomy illustration has complete attribution and a Creative Commons licence link", () => {
  const diagrams = Object.values(ANATOMY_CC_DIAGRAMS).flat();
  assert.ok(diagrams.length >= 8);
  assert.equal(new Set(diagrams.map((item) => item.id)).size, diagrams.length);

  for (const item of diagrams) {
    assert.ok(item.title.trim(), item.id + " is missing a title");
    assert.ok(item.imageUrl.startsWith("https://"), item.id + " is missing an HTTPS image URL");
    assert.ok(item.altText.trim(), item.id + " is missing accessible alternative text");
    assert.ok(item.author.trim(), item.id + " is missing creator attribution");
    assert.ok(item.sourcePageUrl.startsWith("https://commons.wikimedia.org/wiki/File:"), item.id + " is missing its Commons source page");
    assert.ok(item.license.startsWith("CC "), item.id + " is not marked with a CC licence");
    assert.ok(item.licenseUrl.startsWith("https://creativecommons.org/licenses/"), item.id + " is missing a licence link");
    assert.ok(item.description.trim(), item.id + " is missing a caption");
  }
});

test("topic lookup returns only the matching external diagrams and is empty for unsupported topics", () => {
  assert.equal(getCreativeCommonsAnatomyDiagrams("carpal-bones")[0].id, "carpal-bones-cc");
  assert.deepEqual(getCreativeCommonsAnatomyDiagrams("unverified-topic"), []);
  assert.equal(getCreativeCommonsAnatomyDiagrams("kidneys").length, 0);
});

test("carpal image code labels have an explicit readable key", () => {
  const carpal = getCreativeCommonsAnatomyDiagrams("carpal-bones")[0];
  assert.ok(carpal.labelKey?.some((label) => label.includes("Scaphoid")));
  assert.ok(carpal.labelKey?.some((label) => label.includes("Hamate")));
});
