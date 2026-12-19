import { getContext, setContext } from 'svelte';

const KEY = Symbol('alert-dialog');

// Shared by one Alert dialog's Content and its Actions: how many Actions are loading right now.
export class AlertDialogState {
	loading = $state(0);

	get busy() {
		return this.loading > 0;
	}
}

export function setAlertDialog(state: AlertDialogState) {
	return setContext(KEY, state);
}

export function getAlertDialog(): AlertDialogState | undefined {
	return getContext<AlertDialogState | undefined>(KEY);
}
