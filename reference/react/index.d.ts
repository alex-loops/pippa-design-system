import type * as React from 'react';
/** Pippa Design System — stages 3a–3d. Props map 1:1 to Figma component properties. */
type Size = 'sm' | 'md' | 'lg';
type ForcedState = 'hover' | 'focus' | 'pressed' | 'disabled';
export interface IconProps { name: string; size?: 'sm' | 'md' | 'lg'; label?: string; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;
export interface SurfaceProps extends React.HTMLAttributes<HTMLElement> { treatment?: 'solid' | 'raised' | 'sunken' | 'glass' | 'glass-expressive'; padding?: 'none' | 'sm' | 'md' | 'lg'; radius?: 'md' | 'lg' | 'xl' | 'full'; elevation?: 0 | 1 | 2 | 3; theme?: 'light' | 'dark'; as?: string }
export declare function Surface(props: SurfaceProps): React.ReactElement;
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'tonal' | 'outline' | 'accent' | 'ghost' | 'danger'; size?: Size; iconStart?: string; iconEnd?: string; loading?: boolean; fullWidth?: boolean; /** preview only */ state?: ForcedState }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: string; label: string; variant?: 'primary' | 'tonal' | 'outline' | 'accent' | 'ghost'; size?: Size; pressed?: boolean; loading?: boolean; state?: ForcedState }
export declare function IconButton(props: IconButtonProps): React.ReactElement;
export interface ButtonGroupProps { orientation?: 'horizontal' | 'vertical'; align?: 'start' | 'center' | 'end' | 'between'; stackOnMobile?: boolean; label?: string; children?: React.ReactNode }
export declare function ButtonGroup(props: ButtonGroupProps): React.ReactElement;
export interface ChipProps { kind?: 'filter' | 'suggestion'; selected?: boolean; defaultSelected?: boolean; onSelectedChange?: (v: boolean) => void; size?: 'sm' | 'md'; icon?: string; onRemove?: () => void; onClick?: React.MouseEventHandler; disabled?: boolean; state?: 'hover' | 'focus'; children?: React.ReactNode }
export declare function Chip(props: ChipProps): React.ReactElement;
interface FieldBase { label?: string; hideLabel?: boolean; helperText?: string; error?: string; required?: boolean; optional?: boolean; disabled?: boolean; readOnly?: boolean; size?: Size; state?: 'hover' | 'focus'; id?: string }
export interface TextFieldProps extends FieldBase { value?: string; defaultValue?: string; onValueChange?: (v: string) => void; placeholder?: string; type?: string; iconStart?: string; iconEnd?: string; maxLength?: number; showCount?: boolean }
export declare function TextField(props: TextFieldProps): React.ReactElement;
export interface SearchFieldProps extends FieldBase { value?: string; defaultValue?: string; onValueChange?: (v: string) => void; onClear?: () => void; placeholder?: string }
export declare function SearchField(props: SearchFieldProps): React.ReactElement;
export interface TextAreaProps extends FieldBase { value?: string; defaultValue?: string; onValueChange?: (v: string) => void; placeholder?: string; rows?: number; autoResize?: boolean; maxLength?: number; showCount?: boolean }
export declare function TextArea(props: TextAreaProps): React.ReactElement;
export interface SelectProps extends FieldBase { options: Array<string | { value: string; label: string; disabled?: boolean }>; value?: string; defaultValue?: string; onValueChange?: (v: string) => void; placeholder?: string; iconStart?: string }
export declare function Select(props: SelectProps): React.ReactElement;
export interface CheckboxProps { label: string; description?: string; checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (v: boolean) => void; indeterminate?: boolean; disabled?: boolean; error?: boolean; name?: string; value?: string; state?: 'focus' }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;
export interface RadioGroupProps { label: string; hideLabel?: boolean; options: Array<{ value: string; label: string; description?: string; disabled?: boolean }>; value?: string; defaultValue?: string; onValueChange?: (v: string) => void; orientation?: 'vertical' | 'horizontal'; disabled?: boolean; name?: string }
export declare function RadioGroup(props: RadioGroupProps): React.ReactElement;
export interface SwitchProps { label?: string; ariaLabel?: string; description?: string; checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (v: boolean) => void; showState?: boolean; size?: 'sm' | 'md'; disabled?: boolean; state?: 'hover' | 'focus' }
export declare function Switch(props: SwitchProps): React.ReactElement;
export interface OptionListProps { type?: 'single' | 'multiple'; label?: string; hideLabel?: boolean; ariaLabel?: string; options: Array<{ value: string; label: string; description?: string; trailing?: string; disabled?: boolean }>; value?: string | string[]; defaultValue?: string | string[]; onValueChange?: (v: string | string[]) => void; surface?: 'solid' | 'glass' }
export declare function OptionList(props: OptionListProps): React.ReactElement;
export interface SliderProps { label?: string; ariaLabel?: string; min?: number; max?: number; step?: number; value?: number; defaultValue?: number; onValueChange?: (v: number) => void; showValue?: boolean; formatValue?: (v: number) => string; iconStart?: string; iconEnd?: string; disabled?: boolean }
export declare function Slider(props: SliderProps): React.ReactElement;
export interface TabItem { value: string; label: string; icon?: string; count?: number; disabled?: boolean; content?: React.ReactNode }
export interface TabsProps { items: TabItem[]; value?: string; defaultValue?: string; onValueChange?: (v: string) => void; variant?: 'underline' | 'pill'; size?: 'sm' | 'md'; fullWidth?: boolean; ariaLabel?: string }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface SegmentedControlProps { options: Array<{ value: string; label: string; icon?: string; iconOnly?: boolean; disabled?: boolean }>; value?: string; defaultValue?: string; onValueChange?: (v: string) => void; size?: Size; fullWidth?: boolean; mode?: 'value' | 'view'; ariaLabel: string }
export declare function SegmentedControl(props: SegmentedControlProps): React.ReactElement;
export interface TopBarProps { variant?: 'mobile' | 'large' | 'desktop'; treatment?: 'solid' | 'glass' | 'transparent'; floating?: boolean; sticky?: boolean; title?: string; subtitle?: string; back?: boolean; onBack?: () => void; backLabel?: string; leading?: React.ReactNode; actions?: Array<{ icon: string; label: string; onClick?: () => void }>; brand?: string | false; nav?: Array<{ value: string; label: string; href?: string; icon?: string }>; current?: string; defaultCurrent?: string; onNavigate?: (v: string) => void; search?: boolean | string; avatar?: string; onMenu?: () => void; theme?: 'light' | 'dark'; titleAlign?: 'center' | 'start' }
export declare function TopBar(props: TopBarProps): React.ReactElement;
export interface BottomNavProps { items: Array<{ value: string; label: string; icon: string; badge?: number }>; value?: string; defaultValue?: string; onValueChange?: (v: string) => void; labels?: 'always' | 'current'; floating?: boolean; treatment?: 'solid' | 'glass'; centerAction?: { icon?: string; label?: string; size?: 'md' | 'lg'; onClick?: () => void }; ariaLabel?: string; theme?: 'light' | 'dark' }
export declare function BottomNav(props: BottomNavProps): React.ReactElement;
export interface SidebarProps { sections: Array<{ title?: string; items: Array<{ value: string; label: string; icon: string; count?: number; href?: string; disabled?: boolean }> }>; value?: string; defaultValue?: string; onValueChange?: (v: string) => void; collapsed?: boolean; defaultCollapsed?: boolean; onCollapsedChange?: (v: boolean) => void; collapsible?: boolean; brand?: string; footer?: React.ReactNode; ariaLabel?: string; floating?: boolean; treatment?: 'solid' | 'glass' }
export declare function Sidebar(props: SidebarProps): React.ReactElement;
export interface MenuItem { type?: 'item' | 'checkbox' | 'radio' | 'group' | 'separator'; label?: string; description?: string; icon?: string; shortcut?: string; danger?: boolean; disabled?: boolean; checked?: boolean; group?: string; onSelect?: (e?: unknown) => void; onCheckedChange?: (v: boolean) => void }
export interface MenuProps { label: string; items: MenuItem[]; iconOnly?: boolean; trigger?: { variant?: string; icon?: string; size?: Size }; align?: 'start' | 'end'; treatment?: 'solid' | 'glass'; defaultOpen?: boolean }
export declare function Menu(props: MenuProps): React.ReactElement;
export interface ListboxProps extends FieldBase { options: Array<string | { value: string; label: string; icon?: string; description?: string; disabled?: boolean }>; multiple?: boolean; value?: string | string[]; defaultValue?: string | string[]; onValueChange?: (v: string | string[]) => void; placeholder?: string; iconStart?: string; treatment?: 'solid' | 'glass'; defaultOpen?: boolean }
export declare function Listbox(props: ListboxProps): React.ReactElement;
export interface BreadcrumbsProps { items: Array<{ label: string; href?: string; icon?: string; onClick?: () => void }>; maxItems?: number; ariaLabel?: string }
export declare function Breadcrumbs(props: BreadcrumbsProps): React.ReactElement;
type Tone = 'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'error';
export interface BadgeProps { tone?: Tone; variant?: 'soft' | 'outline' | 'count' | 'pip'; size?: 'sm' | 'md'; dot?: boolean; icon?: string; max?: number; anchor?: React.ReactNode; ariaLabel?: string; children?: React.ReactNode }
export declare function Badge(props: BadgeProps): React.ReactElement;
export interface BannerProps { tone?: 'info' | 'success' | 'warning' | 'error' | 'neutral'; layout?: 'inline' | 'page'; title?: string; icon?: string; actions?: React.ReactNode; dismissible?: boolean; onDismiss?: () => void; children?: React.ReactNode }
export declare function Banner(props: BannerProps): React.ReactElement | null;
export interface ToastOptions { title: string; description?: string; tone?: 'success' | 'info' | 'warning' | 'error'; icon?: string; action?: { label: string; onClick?: () => void }; duration?: number }
export interface ToastProps extends ToastOptions { onClose?: () => void; theme?: 'light' | 'dark' }
export declare function Toast(props: ToastProps): React.ReactElement;
export declare function ToastProvider(props: { max?: number; inline?: boolean; children?: React.ReactNode }): React.ReactElement;
export declare function useToast(): { show: (t: ToastOptions | string) => number; dismiss: (id: number) => void };
export interface ProgressProps { value?: number; max?: number; label?: string; hideLabel?: boolean; ariaLabel?: string; helperText?: string; size?: 'sm' | 'md' | 'lg'; showValue?: boolean; formatValue?: (v: number) => string }
export declare function Progress(props: ProgressProps): React.ReactElement;
export interface ProgressRingProps { value?: number; max?: number; size?: 'sm' | 'md' | 'lg'; caption?: string; display?: React.ReactNode; showValue?: boolean; ariaLabel?: string }
export declare function ProgressRing(props: ProgressRingProps): React.ReactElement;
export declare function Skeleton(props: { shape?: 'text' | 'title' | 'circle' | 'rect' | 'pill'; lines?: number; width?: string; height?: string }): React.ReactElement;
export declare function SkeletonGroup(props: { label?: string; children?: React.ReactNode }): React.ReactElement;
export declare function EmptyState(props: { icon?: string; title: string; description?: string; actions?: React.ReactNode; size?: 'page' | 'compact'; headingLevel?: 'h2' | 'h3' | 'h4' }): React.ReactElement;
export declare function Tooltip(props: { content: string; placement?: 'top' | 'bottom'; shortcut?: string; delay?: number; defaultOpen?: boolean; children: React.ReactElement }): React.ReactElement;
export interface PopoverProps { trigger: React.ReactElement; title?: string; ariaLabel?: string; footer?: React.ReactNode; placement?: 'bottom' | 'top'; align?: 'start' | 'center' | 'end'; treatment?: 'solid' | 'glass'; open?: boolean; defaultOpen?: boolean; onOpenChange?: (v: boolean) => void; children?: React.ReactNode }
export declare function Popover(props: PopoverProps): React.ReactElement;
export interface ModalProps { open: boolean; onClose?: () => void; title: string; description?: string; icon?: string; size?: 'sm' | 'md' | 'lg'; tone?: 'default' | 'danger'; treatment?: 'solid' | 'glass'; dismissible?: boolean; hideClose?: boolean; footer?: React.ReactNode; inline?: boolean; children?: React.ReactNode }
export declare function Modal(props: ModalProps): React.ReactElement | null;
export interface SheetProps { open: boolean; onClose?: () => void; side?: 'bottom' | 'right' | 'left'; title: string; description?: string; footer?: React.ReactNode; treatment?: 'solid' | 'glass'; theme?: 'light' | 'dark'; inline?: boolean; children?: React.ReactNode }
export declare function Sheet(props: SheetProps): React.ReactElement | null;
interface WidgetBase { treatment?: 'solid' | 'glass'; padding?: 'none' | 'sm' | 'md' | 'lg'; radius?: 'md' | 'lg' | 'xl'; theme?: 'light' | 'dark'; className?: string }
export declare function OverviewCard(props: WidgetBase & { value: number | string; label?: string; status?: string; size?: 'md' | 'lg'; readout?: 'solid' | 'outline'; action?: { label: string; onClick?: () => void } }): React.ReactElement;
export declare function StatCard(props: WidgetBase & { title: string; icon?: string; metrics: Array<{ label: string; value: string | number; unit?: string }>; onClick?: () => void }): React.ReactElement;
export declare function MediaCard(props: WidgetBase & { title: string; subtitle?: string; image?: string; imageAlt?: string; badge?: string; action?: { icon?: string; label: string; variant?: string; onClick?: () => void } }): React.ReactElement;
export type VoiceState = 'ready' | 'listening' | 'paused' | 'saved';
export declare function VoiceButton(props: { state?: VoiceState; defaultState?: VoiceState; onStateChange?: (s: VoiceState) => void; size?: 'sm' | 'md' | 'lg' | 'xl'; showLabel?: boolean; labels?: Partial<Record<VoiceState, string>>; ariaLabel?: string; disabled?: boolean; onClick?: () => void }): React.ReactElement;
export declare function Waveform(props: { live?: boolean; bars?: number; size?: 'sm' | 'md' }): React.ReactElement;
export declare function VoiceSheet(props: { open?: boolean; state?: VoiceState; defaultState?: VoiceState; onStateChange?: (s: VoiceState) => void; seconds?: number; transcript?: string; reply?: string; layout?: 'sheet' | 'card'; inline?: boolean; sendLabel?: string; onSend?: () => void; onDiscard?: () => void; onClose?: () => void; theme?: 'light' | 'dark' }): React.ReactElement | null;
export declare function Composer(props: { value?: string; defaultValue?: string; onValueChange?: (v: string) => void; placeholder?: string; label?: string; hint?: string; suggestions?: Array<{ label: string; icon?: string; prompt?: string; onSelect?: () => void }>; onSubmit?: (v: string) => void; onVoice?: (() => void) | false }): React.ReactElement;
export declare function RadialMenu(props: { items: Array<{ value: string; label: string; icon: string; onSelect?: () => void }>; value?: string; defaultValue?: string; onValueChange?: (v: string) => void; open?: boolean; defaultOpen?: boolean; onOpenChange?: (v: boolean) => void; size?: 'sm' | 'md'; treatment?: 'solid' | 'glass'; centerIcon?: string; label?: string }): React.ReactElement;
export interface PlanStop { id?: string; time: string; title: string; note?: string; icon?: string; status?: 'done' | 'next' }
export declare function PlanFlow(props: { title?: string; stops?: PlanStop[]; defaultStops?: PlanStop[]; onStopsChange?: (s: PlanStop[]) => void; editable?: boolean; onEditTitle?: (() => void) | false; onEditStop?: (s: PlanStop) => void; onAddStop?: () => void; addLabel?: string }): React.ReactElement;
export declare function ApprovalCard(props: WidgetBase & { title: string; icon?: string; details?: Array<{ icon: string; label: string }>; approveLabel?: string; editLabel?: string; approvedTitle?: string; pendingText?: string; approvedText?: string; status?: 'pending' | 'approved'; defaultStatus?: 'pending' | 'approved'; onStatusChange?: (s: string) => void; onApprove?: () => void; onEdit?: (() => void) | false; onUndo?: () => void }): React.ReactElement;
export interface PiponThinkingProps { state?: 'reading' | 'understanding' | 'writing'; variant?: 'line' | 'filled'; className?: string }
export declare function PiponThinking(props: PiponThinkingProps): React.ReactElement;
export declare function TrustDial(props: { stops: Array<{ label: string; short?: string; description?: string }>; value?: number; defaultValue?: number; onValueChange?: (i: number) => void; label?: string; centerIcon?: string; disabled?: boolean }): React.ReactElement;
export declare function PermissionRequest(props: WidgetBase & { title: string; subtitle?: string; icon?: string; points?: Array<{ icon?: string; title: string; text?: string }>; scopes?: Array<{ value: string; label: string }>; allowLabel?: string; denyLabel?: string; footnote?: string; onAllow?: (scope: string | null) => void; onDeny?: () => void }): React.ReactElement;
declare global { interface Window { PippaDS: { Icon: typeof Icon; Surface: typeof Surface; Button: typeof Button; IconButton: typeof IconButton; ButtonGroup: typeof ButtonGroup; Chip: typeof Chip; TextField: typeof TextField; SearchField: typeof SearchField; TextArea: typeof TextArea; Select: typeof Select; Checkbox: typeof Checkbox; RadioGroup: typeof RadioGroup; Switch: typeof Switch; OptionList: typeof OptionList; Slider: typeof Slider; Tabs: typeof Tabs; SegmentedControl: typeof SegmentedControl; TopBar: typeof TopBar; BottomNav: typeof BottomNav; Sidebar: typeof Sidebar; Menu: typeof Menu; Listbox: typeof Listbox; Breadcrumbs: typeof Breadcrumbs; registerIcons: typeof registerIcons; resetIcons: typeof resetIcons; Badge: typeof Badge; Banner: typeof Banner; Toast: typeof Toast; ToastProvider: typeof ToastProvider; useToast: typeof useToast; Progress: typeof Progress; ProgressRing: typeof ProgressRing; Skeleton: typeof Skeleton; SkeletonGroup: typeof SkeletonGroup; EmptyState: typeof EmptyState; Tooltip: typeof Tooltip; Popover: typeof Popover; Modal: typeof Modal; Sheet: typeof Sheet; OverviewCard: typeof OverviewCard; StatCard: typeof StatCard; MediaCard: typeof MediaCard; VoiceButton: typeof VoiceButton; Waveform: typeof Waveform; VoiceSheet: typeof VoiceSheet; Composer: typeof Composer; RadialMenu: typeof RadialMenu; PlanFlow: typeof PlanFlow; ApprovalCard: typeof ApprovalCard; TrustDial: typeof TrustDial; PermissionRequest: typeof PermissionRequest; PiponThinking: typeof PiponThinking } } }
/** Icon tiers: Icon.utility (stable shared glyphs), Icon.brand (Pippa concepts, swappable). */
export type IconOverride = { path: string; viewBox?: string } | { render: (h: typeof React.createElement) => React.ReactNode; viewBox?: string };
/** Replace brand icons (or, deliberately, utility icons) before rendering. Pass null for a name to restore it. */
export declare function registerIcons(map: Record<string, IconOverride | null>): void;
export declare function resetIcons(): void;
