import assert from "node:assert/strict";

// A review's reading shelf must match the published Galgame records from its year.
export default function verify({ allPosts, localFile, read, main, links }) {
	for (const reviewUrl of allPosts) {
		if (decodeURIComponent(reviewUrl) !== "/posts/galgame年度大赏/2026/")
			continue;
		const reviewHtml = read(localFile(reviewUrl));
		const review = main(reviewHtml);
		if (!review.includes('class="annual-awards"')) continue;
		const jsonLd = JSON.parse(
			reviewHtml.match(
				/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
			)?.[1] || "{}",
		);
		const year = jsonLd.datePublished?.slice(0, 4);
		assert.ok(year, "Annual review needs a publication year");
		const expectedSources = [...allPosts].filter((postUrl) => {
			const html = read(localFile(postUrl));
			const metadata = JSON.parse(
				html.match(
					/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
				)?.[1] || "{}",
			);
			return (
				metadata.datePublished?.startsWith(year) &&
				links(main(html)).includes("/categories/galgame/")
			);
		});
		const shelf =
			review.match(
				/<div class="annual-library-grid">([\s\S]*?)<\/section>/,
			)?.[1] || "";
		assert.deepEqual(
			new Set(links(shelf)),
			new Set(expectedSources),
			"Annual shelf must include all eligible posts and no other year or category",
		);
		assert.equal(
			(review.match(/data-award="/g) || []).length,
			6,
			"Annual review needs six award sections",
		);
		for (const id of [
			"favorite",
			"comfort",
			"music",
			"character",
			"story",
			"art",
			"year-library",
			"in-memory",
		]) {
			assert.ok(
				review.includes(`id="${id}"`),
				`Missing annual navigation target: ${id}`,
			);
		}
		assert.ok(
			review.includes("VISUAL ARTS 官方公告"),
			"Memorial needs its official source",
		);
	}
}
