// biome-ignore lint/suspicious/noShadowRestrictedNames: <toString from mdast-util-to-string>
import { toString } from "mdast-util-to-string";
import getReadingTime from "reading-time";
import sanitizeHtml from "sanitize-html";

export function remarkReadingTime() {
	return (tree, { data }) => {
		const source = toString(tree);
		const textOnPage = data.astro.frontmatter.presentation === "custom"
			? sanitizeHtml(source, { allowedTags: [], allowedAttributes: {} })
			: source;
		const readingTime = getReadingTime(textOnPage);
		data.astro.frontmatter.minutes = Math.max(
			1,
			Math.round(readingTime.minutes),
		);
		data.astro.frontmatter.words = readingTime.words;
	};
}
