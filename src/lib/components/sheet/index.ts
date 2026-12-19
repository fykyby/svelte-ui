import Root from '#lib/components/dialog/dialog.svelte';
import Trigger from '#lib/components/dialog/dialog-trigger.svelte';
import Close from '#lib/components/dialog/dialog-close.svelte';
import Header from '#lib/components/dialog/dialog-header.svelte';
import Footer from '#lib/components/dialog/dialog-footer.svelte';
import Title from '#lib/components/dialog/dialog-title.svelte';
import Description from '#lib/components/dialog/dialog-description.svelte';
import Content from './sheet-content.svelte';

// A Sheet is a Dialog with a different panel: every part but Content is the Dialog's.
export {
	Root,
	Trigger,
	Close,
	Content,
	Header,
	Footer,
	Title,
	Description,
	//
	Root as Sheet,
	Trigger as SheetTrigger,
	Close as SheetClose,
	Content as SheetContent,
	Header as SheetHeader,
	Footer as SheetFooter,
	Title as SheetTitle,
	Description as SheetDescription
};
