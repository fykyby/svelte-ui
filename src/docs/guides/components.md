## Imports and parts

- **Everything comes from the package root:** `import { Button, Card, Hero } from '{{package}}'`. Never import from inside the package's folders.
- **Components are namespaces of parts.** Write `<Card.Root>`, `<Card.Title>`, `<Dialog.Trigger>`. Each part is also exported under a full name (`CardTitle`), but use the namespace form.

## Props and attributes

- **Every part takes `class`,** merged last, so your classes win. Merge your own class lists with `cn` from the package: it treats the named text styles (`text-subhead`…) as font sizes, which a plain `tailwind-merge` doesn't.
- **Other attributes and handlers** (`id`, `aria-label`, `onclick`…) go to the element the part renders. `bind:ref` gives you that element, on parts that render one. In a `Field`, set the control's `id` on `Field.Root`.
- **Interactive parts take a `child` snippet** to render your own element instead, as in Bits UI: `{#snippet child({ props })}<a href="/" {...props}>Home</a>{/snippet}`.
- **Titles take a `level` prop** for the heading level. Their size doesn't change with it.

## Toasts

Call `toast('Saved')`, `toast.success(…)`, `toast.error(…)`, imported from the package.
