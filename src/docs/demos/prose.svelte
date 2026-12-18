<script lang="ts">
	import { Prose } from '#lib';
</script>

<!-- Prose styles plain HTML, e.g. rendered Markdown: {@html html} inside <Prose.Root>. -->
<Prose.Root class="w-full">
	<h1>Release notes</h1>
	<p class="lead">Version 2.0 brings a new type scale and long-form text styles.</p>
	<h2>What's new</h2>
	<p>
		Every text style now comes from one <a href="#typography">type scale</a>. Use
		<code>text-title-2</code> for a page title, or press <kbd>⌘</kbd> <kbd>K</kbd> to find a component.
	</p>
	<ul>
		<li>Named text styles with size, line height and letter spacing</li>
		<li><strong>Heading</strong> and <strong>Text</strong> components</li>
		<li>Prose for Markdown, posts and docs</li>
	</ul>
	<blockquote>
		<p>Headings balance their lines, and paragraphs avoid a lone last word.</p>
	</blockquote>
	<h3>Upgrading</h3>
	<ol>
		<li>Update the package.</li>
		<li>Replace <code>text-sm</code> with <code>text-subhead</code> where you like.</li>
	</ol>
	<pre><code>npm i @fykyby/svelte-ui@latest</code></pre>
	<table>
		<thead><tr><th>Style</th><th>Size</th><th>Use</th></tr></thead>
		<tbody>
			<tr><td>Title 2</td><td>30px</td><td>Page titles</td></tr>
			<tr><td>Body</td><td>16px</td><td>Paragraphs</td></tr>
		</tbody>
	</table>
	<hr />
	<p>Questions? Open an issue.</p>
</Prose.Root>
