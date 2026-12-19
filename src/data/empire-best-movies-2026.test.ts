import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { LISTS } from "./lists";

const list = LISTS.find((item) => item.slug === "empire-best-movies-2026-top-20");

describe("Empire's 2026 film selection", () => {
  test("contains every rank from 20 down to 1 exactly once", () => {
    assert.ok(list);
    const ranks = [...list.body.matchAll(/^## (\d+)\./gm)].map((match) => Number(match[1]));
    assert.deepEqual(ranks, Array.from({ length: 20 }, (_, index) => 20 - index));
  });

  test("uses twenty unique site-hosted film photos and keeps the cover out of the body", () => {
    assert.ok(list);
    const images = [...list.body.matchAll(/!\[[^\]]+\]\(([^)]+)\)/g)].map((match) => match[1]);
    assert.equal(images.length, 20);
    assert.equal(new Set(images).size, 20);
    assert.ok(images.every((image) => image?.startsWith("/__l5e/assets-v1/")));
    assert.equal(list.body.includes(list.image), false);
    assert.ok(list.image.startsWith("/__l5e/assets-v1/"));
  });

  test("keeps the source date separate from the site addition date", () => {
    assert.ok(list);
    assert.equal(list.source.includes("December 10, 2026"), true);
    assert.equal(list.addedAt, "2026-12-19");
    assert.equal(list.narrated, true);
  });
});
