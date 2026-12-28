"use client";

/**
 * Select (Notchset) v1.0.0 · Beautiful UI
 * Docs: https://beautiful-ui.dev/components/select
 * MIT licensed: free to use, change and share.
 */

import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "@/lib/utils";
import { NOTCHSET_ROOT, OWN_SOUND, playCue, useNotchsetPortal, withClass } from "@/lib/beautiful-ui/notchset/instrument";
import { MenuBody, menuLabelClass, menuSeparatorClass } from "@/lib/beautiful-ui/notchset/menu";
import { SelectChevron, SelectItemFace, SelectLeader, SelectNode, SelectRail, SelectRoll, selectContentClass, selectItemClass, selectTriggerClass } from "@/lib/beautiful-ui/notchset/select";

/*
 * Notchset Select (Base UI build). shadcn's Select, same parts, in Notchset: a 40px trigger whose value
 * rolls as it changes, a panel that unrolls under a leader, and 48px options on a rail with one dot
 * that travels to the picked option; the panel closes 400ms later so the move is seen. A disabled
 * option can say why (disabledReason), shown by SelectNote. ↑↓ open and move (skipping disabled),
 * Home/End jump, Enter or Space picks, Esc or Tab closes.
 */

type Items = Record<string, React.ReactNode> | readonly { value: string; label: React.ReactNode }[];
const SelectContext = React.createContext<{ label: (v: unknown) => React.ReactNode; note: string; setNote: (n: string) => void } | null>(null);

/**
 * Labels read from the Select's own <SelectItem> children, so a plain shadcn composition (no `items`)
 * shows "Atlas 3 Flash" rather than "atlas-3-flash" before the popup has ever opened.
 */
function itemLabels(node: React.ReactNode, out = new Map<string, React.ReactNode>()) {
  React.Children.forEach(node, (child) => {
    if (!React.isValidElement(child)) return;
    const props = child.props as { value?: unknown; children?: React.ReactNode };
    if (child.type === SelectItem && typeof props.value === "string") out.set(props.value, props.children);
    else if (props.children) itemLabels(props.children, out);
  });
  return out;
}

/** Generic like Base UI's root: any value type, and `multiple`. Labels come from `items` or the item children. */
function Select<Value = string, Multiple extends boolean | undefined = false>({
  items,
  open: openProp,
  onOpenChange,
  defaultOpen = false,
  children,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple> & { items?: Items }) {
  const [own, setOwn] = React.useState(defaultOpen);
  const open = openProp ?? own;
  const [note, setNote] = React.useState("");
  const close = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(close.current), []);
  React.useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(""), 1800);
    return () => clearTimeout(t);
  }, [note]);
  const inferred = React.useMemo(() => (items ? new Map<string, React.ReactNode>() : itemLabels(children)), [items, children]);
  const label = React.useCallback(
    (v: unknown) => {
      if (v == null) return null;
      if (Array.isArray(items)) return (items as { value: string; label: React.ReactNode }[]).find((i) => i.value === v)?.label ?? String(v);
      if (items) return (items as Record<string, React.ReactNode>)[String(v)] ?? String(v);
      return inferred.get(String(v)) ?? String(v);
    },
    [items, inferred],
  );
  return (
    <SelectContext value={{ label, note, setNote }}>
      <SelectPrimitive.Root
        data-slot="select"
        items={items as SelectPrimitive.Root.Props<Value, Multiple>["items"]}
        open={open}
        onOpenChange={(next, details) => {
          clearTimeout(close.current);
          onOpenChange?.(next, details);
          if (next) {
            playCue(document.activeElement, "tick");
            setOwn(true);
          } else if (details.reason === "item-press") {
            // Let the dot travel to the picked option before the panel rolls up.
            close.current = setTimeout(() => setOwn(false), 400);
          } else setOwn(false);
        }}
        {...props}
      >
        {children}
      </SelectPrimitive.Root>
    </SelectContext>
  );
}

function SelectGroup(props: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({ className, placeholder, ...props }: SelectPrimitive.Value.Props & { placeholder?: React.ReactNode }) {
  const ctx = React.useContext(SelectContext);
  return (
    <SelectPrimitive.Value data-slot="select-value" className={withClass("flex min-w-0 flex-1", className)} {...props}>
      {(value: unknown) => <SelectRoll rollKey={value == null ? "" : String(value)}>{value == null || value === "" ? <span className="text-muted-foreground">{placeholder}</span> : (ctx?.label(value) ?? String(value))}</SelectRoll>}
    </SelectPrimitive.Value>
  );
}

function SelectTrigger({ className, children, meta, size = "default", ...props }: SelectPrimitive.Trigger.Props & { meta?: React.ReactNode; size?: "sm" | "default" }) {
  return (
    <SelectPrimitive.Trigger
      {...NOTCHSET_ROOT}
      data-slot="select-trigger"
      data-size={size}
      className={withClass(cn(`notchset-focus`, selectTriggerClass, size === "sm" && "h-8"), className)}
      {...props}
    >
      <SelectNode />
      {children}
      {meta && <span className="flex-none font-mono text-[11px] tracking-[0.04em] whitespace-nowrap text-muted-foreground tabular-nums">{meta}</span>}
      <SelectPrimitive.Icon className="flex">
        <SelectChevron />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  // Notchset's panel hangs from a leader line under the trigger; true lays it over the trigger, as shadcn can.
  alignItemWithTrigger = false,
  container,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<SelectPrimitive.Positioner.Props, "side" | "sideOffset" | "align" | "alignOffset" | "alignItemWithTrigger"> & { container?: SelectPrimitive.Portal.Props["container"] }) {
  const scoped = useNotchsetPortal();
  return (
    <SelectPrimitive.Portal container={container ?? scoped}>
      <SelectPrimitive.Positioner className="isolate z-50 outline-none" side={side} sideOffset={sideOffset} align={align} alignOffset={alignOffset} alignItemWithTrigger={alignItemWithTrigger} collisionPadding={8}>
        <SelectPrimitive.Popup {...NOTCHSET_ROOT} data-slot="select-content" className={withClass(selectContentClass, className)} {...props}>
          <SelectLeader />
          <div className="min-h-0 overflow-hidden">
            <SelectPrimitive.List className="relative">
              <MenuBody className="py-1">
                {children}
                <SelectRail selectedAttr="data-selected" />
              </MenuBody>
            </SelectPrimitive.List>
          </div>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return <SelectPrimitive.GroupLabel data-slot="select-label" className={withClass(menuLabelClass, className)} {...props} />;
}

function SelectItem({
  className,
  children,
  meta,
  tag,
  signalTag,
  disabledReason,
  disabled,
  onPointerDown,
  ...props
}: SelectPrimitive.Item.Props & { meta?: React.ReactNode; tag?: React.ReactNode; signalTag?: boolean; disabledReason?: string }) {
  const ctx = React.useContext(SelectContext);
  return (
    <SelectPrimitive.Item
      {...OWN_SOUND}
      data-slot="select-item"
      disabled={disabled}
      title={disabled ? disabledReason : undefined}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        if (disabled && disabledReason) {
          playCue(e.currentTarget, "signal");
          ctx?.setNote(disabledReason);
        }
      }}
      className={withClass(selectItemClass, className)}
      {...props}
    >
      <SelectItemFace meta={meta} tag={tag} signalTag={signalTag}>
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      </SelectItemFace>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return <SelectPrimitive.Separator data-slot="select-separator" className={withClass(menuSeparatorClass, className)} {...props} />;
}

/** The line under the select: your helper, or a disabled option's reason in signal for a moment. */
function SelectNote({ className, children, ...props }: React.ComponentProps<"span">) {
  const ctx = React.useContext(SelectContext);
  return (
    <span
      aria-live="polite"
      data-slot="select-note"
      className={cn("font-mono text-[11px] tracking-[0.04em] [text-wrap:pretty]", ctx?.note ? "text-[var(--notchset-signal-text,var(--destructive))]" : "text-muted-foreground", className)}
      {...props}
    >
      {ctx?.note || children}
    </span>
  );
}

function SelectScrollUpButton(props: SelectPrimitive.ScrollUpArrow.Props) {
  return <SelectPrimitive.ScrollUpArrow data-slot="select-scroll-up-button" {...props} />;
}
function SelectScrollDownButton(props: SelectPrimitive.ScrollDownArrow.Props) {
  return <SelectPrimitive.ScrollDownArrow data-slot="select-scroll-down-button" {...props} />;
}

export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectNote, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue };
