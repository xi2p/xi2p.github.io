type Post = { data: { draft?: boolean; category?: string | null } };
type Category = { data: { name: string; draft?: boolean } };

// Category drafts also withhold their posts from every production entry point.
export function filterDraftPosts<T extends Post>(
	posts: T[],
	categories: Category[],
	includeDrafts: boolean,
): T[] {
	if (includeDrafts) return posts;
	const draftCategories = new Set(
		categories
			.filter(({ data }) => data.draft === true)
			.map(({ data }) => data.name.trim().toLowerCase()),
	);
	return posts.filter(
		({ data }) =>
			data.draft !== true &&
			!draftCategories.has(data.category?.trim().toLowerCase() ?? ""),
	);
}
