import { getContext, setContext } from 'svelte';

const KEY = Symbol('svelte-ui-field');

/**
 * Shared by a Field and its parts. Controls (Input, Textarea, Select.Trigger) read it to get
 * their id, aria-describedby and aria-invalid, so the label, hint and error are linked to them.
 */
export class FieldState {
	readonly id: string;
	/** On Field.Label. Controls that aren't an input (Radio group, Slider) point to it with
	 * aria-labelledby, since a label's for only works on inputs. */
	readonly labelId: string;
	readonly descriptionId: string;
	readonly errorId: string;
	descriptions = $state(0);
	errors = $state(0);
	#invalid: () => boolean;

	constructor(id: string, invalid: () => boolean) {
		this.id = id;
		this.labelId = `${id}-label`;
		this.descriptionId = `${id}-description`;
		this.errorId = `${id}-error`;
		this.#invalid = invalid;
	}

	/** Invalid when the Field says so, or while a Field.Error has a message. */
	get invalid() {
		return this.#invalid() || this.errors > 0;
	}

	get describedBy() {
		const ids = [];
		if (this.descriptions > 0) ids.push(this.descriptionId);
		if (this.errors > 0) ids.push(this.errorId);
		return ids.length ? ids.join(' ') : undefined;
	}

	/** Attributes for the control inside the field. Spread before the control's own props. */
	get controlProps() {
		return {
			id: this.id,
			'aria-describedby': this.describedBy,
			'aria-invalid': this.invalid ? ('true' as const) : undefined
		};
	}
}

export function setField(state: FieldState) {
	return setContext(KEY, state);
}

export function getField(): FieldState | undefined {
	return getContext<FieldState | undefined>(KEY);
}
