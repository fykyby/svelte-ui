## Replace the text

Wrap the layout's content in `Strings.Provider` to translate the text the kit writes itself, like button labels and screen reader text:

```svelte
<Strings.Provider strings={{ close: 'Schließen' }}>
	{@render children()}
</Strings.Provider>
```

Anything you leave out stays in English.

## Dates

Date and time inputs also take a `locale`. It sets the order of the parts, the names of months and days, and a 12 or 24 hour clock.
