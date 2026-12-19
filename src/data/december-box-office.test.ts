import { test } from "node:test";
import assert from "node:assert/strict";
import { ARTICLES } from "./articles";
import { NEWS } from "./news";
import { HOMEPAGE_FEATURED_REVIEW_SLUG, HOMEPAGE_TOP_ROW_SLUGS, findArticleBySlug, homepageLeadRows } from "@/lib/homepage-lead";
import { isCommentedPost } from "@/lib/comments";

const slugs = [
  "spider-man-brand-new-day-netflix-december-29",
  "hunger-games-sunrise-on-the-reaping-554-million-box-office",
  "the-odyssey-nolan-pattinson-beggars-line-1-8-billion",
];

test("three requested film cards appear once in the first homepage row", () => {
  const lead = findArticleBySlug(ARTICLES, HOMEPAGE_FEATURED_REVIEW_SLUG);
  const sides = HOMEPAGE_TOP_ROW_SLUGS.map((slug) => findArticleBySlug(ARTICLES, slug)).filter((a): a is NonNullable<typeof a> => Boolean(a));
  const { rows } = homepageLeadRows(lead, undefined, undefined, sides, [], ARTICLES);
  assert.equal(rows[0]?.center.newsSlug, slugs[0]);
  assert.equal(rows[0]?.sides[0]?.listSlug, "empire-best-movies-2026-top-20");
  assert.deepEqual(rows[0]?.sides.slice(1, 3).map((a) => a.newsSlug), slugs.slice(1));
  for (const slug of slugs) {
    assert.equal(rows.flatMap((r) => [r.center, ...r.sides]).filter((a) => a.newsSlug === slug).length, 1);
  }
});

test("new stories enter the ten newest dated and commented posts", () => {
  for (const slug of slugs) {
    assert.equal(ARTICLES.filter((a) => a.newsSlug === slug).length, 1);
    assert.equal(ARTICLES.find((a) => a.newsSlug === slug)?.addedAt, "2026-12-14");
    assert.equal(isCommentedPost(slug), true);
    assert.ok(NEWS.find((n) => n.slug === slug)?.image.startsWith("/__l5e/assets-v1/"));
  }
  for (const slug of ["the-body-netflix-coming-of-age-review", "mike-flanagan-carrie-three-seasons-trilogy-plan", "robert-eggers-werwulf-scariest-horror-movie"]) {
    assert.equal(isCommentedPost(slug), false);
  }
});