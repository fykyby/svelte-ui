<script lang="ts">
	import { Menubar } from '#lib';

	let showToolbar = $state(true);
	let showSidebar = $state(false);
	let zoom = $state('100');
</script>

<!-- Tall so the menus fit in the preview. -->
<div class="flex h-80 w-full justify-center">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>File</Menubar.Trigger>
			<Menubar.Content class="w-56">
				<Menubar.Item>New file <Menubar.Shortcut>⌘N</Menubar.Shortcut></Menubar.Item>
				<Menubar.Item>Open… <Menubar.Shortcut>⌘O</Menubar.Shortcut></Menubar.Item>
				<Menubar.Sub>
					<Menubar.SubTrigger>Share</Menubar.SubTrigger>
					<Menubar.SubContent class="w-44">
						<Menubar.Item>Copy link</Menubar.Item>
						<Menubar.Item>Email</Menubar.Item>
					</Menubar.SubContent>
				</Menubar.Sub>
				<Menubar.Separator />
				<Menubar.Item>Save <Menubar.Shortcut>⌘S</Menubar.Shortcut></Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>Edit</Menubar.Trigger>
			<Menubar.Content class="w-56">
				<Menubar.Item>Undo <Menubar.Shortcut>⌘Z</Menubar.Shortcut></Menubar.Item>
				<Menubar.Item>Redo <Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut></Menubar.Item>
				<Menubar.Separator />
				<Menubar.Item>Cut <Menubar.Shortcut>⌘X</Menubar.Shortcut></Menubar.Item>
				<Menubar.Item>Copy <Menubar.Shortcut>⌘C</Menubar.Shortcut></Menubar.Item>
				<Menubar.Item>Paste <Menubar.Shortcut>⌘V</Menubar.Shortcut></Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>View</Menubar.Trigger>
			<Menubar.Content class="w-56">
				<Menubar.CheckboxItem bind:checked={showToolbar}>Toolbar</Menubar.CheckboxItem>
				<Menubar.CheckboxItem bind:checked={showSidebar}>Sidebar</Menubar.CheckboxItem>
				<Menubar.Separator />
				<Menubar.RadioGroup bind:value={zoom}>
					<Menubar.RadioItem value="75">75%</Menubar.RadioItem>
					<Menubar.RadioItem value="100">100%</Menubar.RadioItem>
					<Menubar.RadioItem value="125">125%</Menubar.RadioItem>
				</Menubar.RadioGroup>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</div>
