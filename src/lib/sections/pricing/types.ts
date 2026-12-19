// In a plain module, so ESLint can follow the type into other sections (Comparison table).
export type Plan = {
	name: string;
	/** Formatted price, e.g. "$29" or "Free". */
	price: string;
	/** Shown after the price, e.g. "/month". */
	period?: string;
	description?: string;
	features?: string[];
	/** Label of the plan's button. Without one (and without the `action` snippet), no button. */
	action?: string;
	href?: string;
	/**
	 * The plan to recommend: its button is the primary one, and it shows `badge`.
	 * Its card stays the same size as the others.
	 */
	featured?: boolean;
	/** Label shown beside the name of a featured plan, e.g. "Most popular". */
	badge?: string;
};
