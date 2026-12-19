// In a plain module, so ESLint can follow the types into the demos.

/**
 * One column: a product, plan or version. Only the name is required; the header shows whatever
 * else is given. A Pricing `Plan` fits too, so a pricing page can pass the same plans.
 */
export type ComparisonColumn = {
	name: string;
	/** Formatted price, e.g. "$29" or "Free". */
	price?: string;
	/** Shown after the price, e.g. "/month". */
	period?: string;
	/** Label of the column's button. Without one (and without the `action` snippet), no button. */
	action?: string;
	href?: string;
	/** The column to recommend: its button is the primary one. */
	featured?: boolean;
};

export type ComparisonFeature = {
	name: string;
	/**
	 * One value per column, in the columns' order: `true` for a check, `false` for a dash, or
	 * text like "10 GB" or "Unlimited".
	 */
	values: (boolean | string)[];
	/**
	 * The group it belongs to, e.g. "Security". A group's heading shows above its first
	 * feature, so keep a group's features together.
	 */
	group?: string;
};
