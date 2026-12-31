import path from "node:path";
import MarkdownIt from "markdown-it";

// Custom posts own their HTML and CSS. This loader only publishes relative assets.
const assets = import.meta.glob<string>(
	"../content/posts/**/*.{css,png,jpg,jpeg,webp,avif,gif,svg}",
	{ query: "?url", import: "default" },
);
const markdown = new MarkdownIt({ html: true });

export async function renderCustomPost(body: string, id: string) {
	const html = markdown.render(body);
	const tags = [...html.matchAll(/<(img|link)\b[^>]*>/gi)].map((match) => {
		const tag = match[0];
		const stylesheet =
			match[1].toLowerCase() === "link" &&
			/\brel\s*=\s*(["'])stylesheet\1/i.test(tag);
		const attribute = tag.match(
			stylesheet ? /\bhref\s*=\s*(["'])(.*?)\1/i : /\bsrc\s*=\s*(["'])(.*?)\1/i,
		);
		return { tag, stylesheet, attribute };
	});
	const urls = [
		...new Set(
			tags.flatMap(({ attribute }) => (attribute ? [attribute[2]] : [])),
		),
	];
	const resolved = new Map(
		await Promise.all(
			urls.map(async (src) => {
				if (/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(src))
					return [src, src] as const;
				const [, file, suffix] = src.match(/^([^?#]*)(.*)$/)!;
				const key = path.posix.normalize(
					`../content/posts/${path.posix.dirname(id)}/${decodeURIComponent(file)}`,
				);
				const load = assets[key];
				if (!load)
					throw new Error(`Missing custom post asset in ${id}: ${src}`);
				return [src, `${await load()}${suffix}`] as const;
			}),
		),
	);
	const replacements = new Map<string, string>();
	const styles: string[] = [];
	for (const { tag, stylesheet, attribute } of tags) {
		if (!attribute) continue;
		const src = resolved.get(attribute[2])!;
		if (stylesheet) {
			styles.push(src);
			replacements.set(tag, "");
		} else {
			replacements.set(tag, tag.replace(attribute[0], `src="${src}"`));
		}
	}
	return {
		html: html.replace(
			/<(?:img|link)\b[^>]*>/gi,
			(tag) => replacements.get(tag) ?? tag,
		),
		styles: [...new Set(styles)],
	};
}
