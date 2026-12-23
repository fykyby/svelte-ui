import { error } from '@sveltejs/kit';
import { Marked } from 'marked';
import { name } from '../../../package.json';
import design from '#lib/DESIGN.md?raw';
import { apiHeadings, type PageHeading } from '../api/headings.js';
import { loadApi } from '../api/load.js';
import { guides } from './index.js';

const files = import.meta.glob<string>('./*.md', { eager: true, query: '?raw', import: 'default' });

const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^\w]+/g, '-')
		.replace(/^-|-$/g, '');

const marked = new Marked({
	renderer: {
		// Headings get an id, so they can be linked to.
		heading({ tokens, depth, text }) {
			const content = this.parser.parseInline(tokens);
			return `<h${depth} id="${slugify(text)}" class="scroll-mt-24">${content}</h${depth}>\n`;
		}
	}
});

/** A guide's text: HTML, with code blocks kept apart so they get the kit's Code block. */
export type GuideBlock = { html: string } | { code: string };

/** Rendered while prerendering, so the Markdown parser never reaches the browser. */
export function loadGuide(slug: string) {
	const guide = guides.find((g) => g.slug === slug);
	if (!guide) error(404, 'Page not found');

	// The page draws the title itself.
	const source = slug === 'design' ? design.replace(/^# .*\s+/, '') : files[`./${slug}.md`];
	const blocks: GuideBlock[] = [];
	const headings: PageHeading[] = [];
	for (const token of marked.lexer(source.replaceAll('{{package}}', name))) {
		if (token.type === 'code') {
			blocks.push({ code: (token as { text: string }).text });
			continue;
		}
		if (token.type === 'heading' && (token as { depth: number }).depth === 2) {
			const { text } = token as { text: string };
			headings.push({ id: slugify(text), title: text });
		}
		const html = marked.parser([token]);
		const last = blocks.at(-1);
		if (last && 'html' in last) last.html += html;
		else blocks.push({ html });
	}
	const api = loadApi(guide.api ?? []);
	return { guide, blocks, headings: [...headings, ...apiHeadings(api)], api };
}
