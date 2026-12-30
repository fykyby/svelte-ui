// fykyby/svelte-ui public API.
// Components are exported as namespaces, e.g. `<Card.Root>`, `<Button.Root>`.
// Theme: `@import '@fykyby/svelte-ui/theme.css';` after `@import 'tailwindcss';`.
// Components grouped by what they do, then full-width page sections. (The docs list them A–Z.)

export { cn, textStyles, type Content, type HeadingLevel, type TextStyle } from './utils.js';
export { toggleTheme, setTheme } from './theme-mode.js';
export { ModeWatcher } from 'mode-watcher';
// Translates the text the kit writes itself.
export * as Strings from './components/strings/index.js';

// ── Components: actions ──────────────────────────────────────────────────────
export * as Button from './components/button/index.js';
export * as CopyButton from './components/copy-button/index.js';
export * as ToggleGroup from './components/toggle-group/index.js';
export * as ThemeToggle from './components/theme-toggle/index.js';
export * as IconSwap from './components/icon-swap/index.js';

// ── Components: typography ───────────────────────────────────────────────────
export * as Heading from './components/heading/index.js';
export * as Text from './components/text/index.js';
export * as Code from './components/code/index.js';
export * as Kbd from './components/kbd/index.js';
export * as Link from './components/link/index.js';
export * as Prose from './components/prose/index.js';
export * as CodeBlock from './components/code-block/index.js';

// ── Components: forms ────────────────────────────────────────────────────────
export * as Input from './components/input/index.js';
export * as InputGroup from './components/input-group/index.js';
export * as Textarea from './components/textarea/index.js';
export * as Select from './components/select/index.js';
export * as Combobox from './components/combobox/index.js';
export * as DateInput from './components/date-input/index.js';
export * as TimeInput from './components/time-input/index.js';
export * as TagsInput from './components/tags-input/index.js';
export * as OtpInput from './components/otp-input/index.js';
export * as Checkbox from './components/checkbox/index.js';
export * as Switch from './components/switch/index.js';
export * as RadioGroup from './components/radio-group/index.js';
export * as Slider from './components/slider/index.js';
export * as FileUpload from './components/file-upload/index.js';
export * as Label from './components/label/index.js';
export * as Field from './components/field/index.js';

// ── Components: layout ───────────────────────────────────────────────────────
export * as Card from './components/card/index.js';
export * as Tabs from './components/tabs/index.js';
export * as Accordion from './components/accordion/index.js';
export * as Collapsible from './components/collapsible/index.js';
export * as Carousel from './components/carousel/index.js';
export type { CarouselApi } from './components/carousel/index.js';
export * as Separator from './components/separator/index.js';

// ── Components: navigation ───────────────────────────────────────────────────
export * as Sidebar from './components/sidebar/index.js';
export * as Header from './components/header/index.js';
export * as NavigationMenu from './components/navigation-menu/index.js';
export * as Breadcrumb from './components/breadcrumb/index.js';
export * as Pagination from './components/pagination/index.js';
export * as Tree from './components/tree/index.js';

// ── Components: overlays ─────────────────────────────────────────────────────
export * as Dialog from './components/dialog/index.js';
export * as AlertDialog from './components/alert-dialog/index.js';
export * as Sheet from './components/sheet/index.js';
export * as DropdownMenu from './components/dropdown-menu/index.js';
export * as ContextMenu from './components/context-menu/index.js';
export * as Menubar from './components/menubar/index.js';
export * as Command from './components/command/index.js';
export * as Popover from './components/popover/index.js';
export * as Tooltip from './components/tooltip/index.js';

// ── Components: feedback ─────────────────────────────────────────────────────
export * as Alert from './components/alert/index.js';
export * as Banner from './components/banner/index.js';
export * as Toast from './components/sonner/index.js';
export { toast } from 'svelte-sonner';
export * as Progress from './components/progress/index.js';
export * as Skeleton from './components/skeleton/index.js';
export * as Spinner from './components/spinner/index.js';
export * as EmptyState from './components/empty-state/index.js';

// ── Components: data ─────────────────────────────────────────────────────────
export * as Badge from './components/badge/index.js';
export * as Avatar from './components/avatar/index.js';
export * as ItemList from './components/item-list/index.js';
export * as DragDrop from './components/drag-drop/index.js';
export type { DragDropMove, DragDropTarget } from './components/drag-drop/index.js';
export * as DescriptionList from './components/description-list/index.js';
export * as Table from './components/table/index.js';
export * as DataTable from './components/data-table/index.js';
export type { ColumnDef } from '@tanstack/table-core';
export * as StatCard from './components/stat-card/index.js';
export * as Chart from './components/chart/index.js';
export type { ChartSeries } from './components/chart/index.js';
export * as QrCode from './components/qr-code/index.js';

// ── Sections (full-width page sections) ──────────────────────────────────────
export * as Section from './sections/section/index.js';
export type { ImageAttributes, ImageSource } from './internal/image.js';
export * as Hero from './sections/hero/index.js';
export * as LogoCloud from './sections/logo-cloud/index.js';
export type { Logo } from './sections/logo-cloud/index.js';
export * as Features from './sections/features/index.js';
export type { Feature } from './sections/features/index.js';
export * as Steps from './sections/steps/index.js';
export type { Step } from './sections/steps/index.js';
export * as Stats from './sections/stats/index.js';
export type { Stat } from './sections/stats/index.js';
export * as Testimonials from './sections/testimonials/index.js';
export type { Testimonial } from './sections/testimonials/index.js';
export * as Pricing from './sections/pricing/index.js';
export * as ComparisonTable from './sections/comparison-table/index.js';
export type { ComparisonColumn, ComparisonFeature } from './sections/comparison-table/index.js';
export * as Posts from './sections/posts/index.js';
export type { Post } from './sections/posts/index.js';
export * as Timeline from './sections/timeline/index.js';
export type { TimelineEntry } from './sections/timeline/index.js';
export * as Gallery from './sections/gallery/index.js';
export type { GalleryImage } from './sections/gallery/index.js';
export * as Article from './sections/article/index.js';
export * as Faq from './sections/faq/index.js';
export type { Question } from './sections/faq/index.js';
export type { Plan } from './sections/pricing/index.js';
export * as Cta from './sections/cta/index.js';
export * as Newsletter from './sections/newsletter/index.js';
export * as Footer from './sections/footer/index.js';
export type { FooterColumn } from './sections/footer/index.js';
