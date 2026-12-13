import { test } from "node:test";
import assert from "node:assert/strict";
import { REVIEWS } from "./reviews";
import { NEWS } from "./news";
import { LISTS } from "./lists";
import { ARTICLES } from "./articles";
import { HOMEPAGE_TOP_FEATURE_SLUG, HOMEPAGE_FEATURE_AFTER_LEAD_ROW, findArticleBySlug } from "@/lib/homepage-lead";
import { isCommentedPost } from "@/lib/comments";
import { isNarrated } from "@/lib/narration";

test("The Body is reserved as a full-width story immediately after the first lead row", () => {
  assert.equal(HOMEPAGE_TOP_FEATURE_SLUG, "the-body-netflix-coming-of-age-review");
  assert.equal(HOMEPAGE_FEATURE_AFTER_LEAD_ROW, 0);
  const card = findArticleBySlug(ARTICLES, HOMEPAGE_TOP_FEATURE_SLUG);
  assert.ok(card);
  assert.equal(card.reviewSlug, "the-body-netflix-coming-of-age-review");
});

test("older review leaves the newest-card date set, which stays at ten", () => {
  const review = REVIEWS.find((item) => item.slug === HOMEPAGE_TOP_FEATURE_SLUG);
  assert.ok(review);
  assert.equal(review.addedAt, undefined);
  assert.equal([...REVIEWS, ...NEWS, ...LISTS].filter((item) => item.addedAt).length, 10);
});

test("The Body keeps narration but leaves the newest-post comments", () => {
  assert.equal(isNarrated("the-body-netflix-coming-of-age-review"), true);
  assert.equal(isCommentedPost("the-body-netflix-coming-of-age-review"), false);
});