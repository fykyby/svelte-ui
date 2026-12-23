export type ApiProp = {
	name: string;
	/** Passed on to Bits UI, not the kit's own. */
	bits: boolean;
	type: string;
	required: boolean;
	/** Works with `bind:`. */
	bindable: boolean;
	default?: string;
	description: string;
};

/** One component of a namespace, e.g. Root of Card. */
export type ApiPart = { name: string; props: ApiProp[] };

/** An object type that props refer to, e.g. Feature. */
export type ApiType = { name: string; props: ApiProp[] };

/** A namespace the package exports, e.g. Card. */
export type ApiNamespace = { name: string; parts: ApiPart[]; types: ApiType[] };
