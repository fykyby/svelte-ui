import Root from './alert-dialog.svelte';
import Content from './alert-dialog-content.svelte';
import Action from './alert-dialog-action.svelte';
import Cancel from './alert-dialog-cancel.svelte';
import Trigger from '#lib/components/dialog/dialog-trigger.svelte';
import Header from '#lib/components/dialog/dialog-header.svelte';
import Footer from '#lib/components/dialog/dialog-footer.svelte';
import Title from '#lib/components/dialog/dialog-title.svelte';
import Description from '#lib/components/dialog/dialog-description.svelte';

// Trigger, Header, Footer, Title and Description are the Dialog's: Bits UI's AlertDialog shares
// its state, so they work inside it unchanged.
export {
	Root,
	Trigger,
	Content,
	Header,
	Footer,
	Title,
	Description,
	Action,
	Cancel,
	//
	Root as AlertDialog,
	Trigger as AlertDialogTrigger,
	Content as AlertDialogContent,
	Header as AlertDialogHeader,
	Footer as AlertDialogFooter,
	Title as AlertDialogTitle,
	Description as AlertDialogDescription,
	Action as AlertDialogAction,
	Cancel as AlertDialogCancel
};
