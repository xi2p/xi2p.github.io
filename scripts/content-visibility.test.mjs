import assert from "node:assert/strict";
import test from "node:test";
import { filterDraftPosts } from "../src/utils/content-visibility.ts";

const post = (category, draft = false) => ({ data: { category, draft } });
const category = (name, draft = false) => ({ data: { name, draft } });

test("production excludes posts in a draft category, even when the posts are published", () => {
	const hidden = post("GalGame年度大赏");
	const visible = post("Galgame");
	assert.deepEqual(
		filterDraftPosts([hidden, visible], [category("GalGame年度大赏", true)], false),
		[visible],
	);
});

test("category draft matching ignores surrounding whitespace and letter case", () => {
	assert.deepEqual(
		filterDraftPosts([post(" galgame年度大赏 ")], [category(" GalGame年度大赏 ", true)], false),
		[],
	);
});

test("publishing a category keeps its individual draft posts hidden", () => {
	const visible = post("Galgame");
	assert.deepEqual(
		filterDraftPosts([post("Galgame", true), visible], [category("Galgame")], false),
		[visible],
	);
});

test("development preview includes draft categories and draft posts", () => {
	const posts = [post("GalGame年度大赏"), post("Galgame", true)];
	assert.deepEqual(
		filterDraftPosts(posts, [category("GalGame年度大赏", true)], true),
		posts,
	);
});

test("categories without metadata and uncategorized posts remain public", () => {
	const posts = [post("新分类"), post(null), post(undefined)];
	assert.deepEqual(filterDraftPosts(posts, [], false), posts);
});
