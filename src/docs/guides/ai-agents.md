## Set up your agent

The package ships with guides written for agents, so they always match your installed version. Agents rarely look inside `node_modules` on their own. Add this to your app's `CLAUDE.md` or `AGENTS.md`:

```md
## UI

This app uses {{package}}. Its guides are in `node_modules/{{package}}/dist/`.

- Before you write markup or styles, read `DESIGN.md`.
- Before you use the kit, read `USAGE.md`. It lists every component and section.
- Before you use a component or section, read its example in `examples/`.
- Use a component or section from the kit before you build your own.
- Use the kit's design tokens, never raw colors, sizes or shadows.
```

## What the agent reads

Everything is in `node_modules/{{package}}/dist/`:

- **`DESIGN.md`** has the design rules: tokens, spacing, radius, surfaces and layout. They keep custom UI consistent with the kit.
- **`USAGE.md`** has the setup, the conventions, and an index of every component and section.
- **`examples/`** has working code for every component and section.
- **`components/` and `sections/`** have the source, for props the examples don't show. Agents should only read these folders, and import everything from `{{package}}`.

## Check the result

Ask the agent to run your type check, and to look at the page in light and dark mode and at phone width.
