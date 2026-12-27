"use client";

/**
 * File Dropzone (Notchset) v1.0.0 · Beautiful UI
 * Docs: https://beautiful-ui.dev/components/file-dropzone
 * MIT licensed: free to use, change and share.
 */

import * as React from "react";
import { cn } from "@/lib/utils";
import {
	NOTCHSET_ROOT,
	OWN_SOUND,
	Scanner,
	motionOff,
	playCue,
	useLatest,
} from "@/lib/beautiful-ui/notchset/instrument";
import { RollingLabel } from "@/lib/beautiful-ui/notchset/calendar";

/*
 * Notchset File Dropzone (no primitive, one file for both builds). A 172px zone with no
 * dashed border: four 14px crop marks that ink on hover and pull 10px inward while a file is over it,
 * three paper sheets that lift and fan out, and a title that reads RELEASE TO UPLOAD. Click, Enter,
 * Space, drop or paste. Below, 56px rows: an extension badge, the name, and a status line (uploading
 * with a 2px bar that settles, indexing with the scanner, ready with chunks, failed with RESUME, too
 * large). Rows open from 0 to 56px as they arrive and fold away when removed.
 */

const TRACE = "cubic-bezier(.7,0,.25,1)";
const POP = "cubic-bezier(.34,1.9,.5,1)";
const SETTLE = "cubic-bezier(.34,1.3,.5,1)";
const MB = 1024 * 1024;

export const formatBytes = (b: number) =>
	b <= 0
		? "0 KB"
		: b < MB
			? `${Math.max(1, Math.round(b / 1024))} KB`
			: `${(b / MB).toFixed(1)} MB`;

/** Whether a file matches an `accept` list (".pdf", "image/*", "application/json"), as the picker does. */
export function accepts(file: File, accept: string | undefined) {
	if (!accept?.trim()) return true;
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return accept.split(",").some((raw) => {
		const t = raw.trim().toLowerCase();
		if (!t) return false;
		if (t.startsWith(".")) return name.endsWith(t);
		if (t.endsWith("/*")) return type.startsWith(t.slice(0, -1));
		return type === t;
	});
}

function FileDropzone({
	onFiles,
	onReject,
	accept,
	multiple = true,
	disabled,
	title = "DROP FILES HERE",
	overTitle = "RELEASE TO UPLOAD",
	description,
	hint,
	className,
	"aria-label":
		ariaLabel = "Upload files. Drop, paste, or press Enter to choose",
}: {
	onFiles: (files: File[]) => void;
	/** Files that don't match `accept`, from a drop or a paste (the picker never offers them). */
	onReject?: (files: File[]) => void;
	accept?: string;
	multiple?: boolean;
	disabled?: boolean;
	title?: React.ReactNode;
	overTitle?: React.ReactNode;
	description?: React.ReactNode;
	/** Accepted types and limits, in mono caps. */
	hint?: React.ReactNode;
	className?: string;
	"aria-label"?: string;
}) {
	const input = React.useRef<HTMLInputElement>(null);
	const zone = React.useRef<HTMLDivElement>(null);
	const [over, setOver] = React.useState(false);
	const take = (list: FileList | null | undefined, el: Element | null) => {
		const all = Array.from(list ?? []);
		if (!all.length || disabled) return;
		// Drops and pastes get the same check as the picker.
		const files = all.filter((f) => accepts(f, accept));
		const rejected = all.filter((f) => !accepts(f, accept));
		if (rejected.length) onReject?.(rejected);
		if (!files.length) {
			playCue(el, "signal");
			return;
		}
		playCue(el, "tick");
		onFiles(multiple ? files : files.slice(0, 1));
	};
	const corners = cn(
		"pointer-events-none absolute bg-no-repeat",
		"[background-image:linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor)]",
		"[background-position:0_0,0_0,100%_0,100%_0,0_100%,0_100%,100%_100%,100%_100%] [background-size:14px_1px,1px_14px,14px_1px,1px_14px,14px_1px,1px_14px,14px_1px,1px_14px]",
	);
	return (
		<>
			<div
				ref={zone}
				{...NOTCHSET_ROOT}
				{...OWN_SOUND}
				role="button"
				tabIndex={disabled ? -1 : 0}
				aria-label={ariaLabel}
				aria-disabled={disabled || undefined}
				data-slot="file-dropzone"
				data-over={over || undefined}
				onClick={() => !disabled && input.current?.click()}
				onKeyDown={(e) => {
					if (e.key !== "Enter" && e.key !== " ") return;
					e.preventDefault();
					if (!disabled) input.current?.click();
				}}
				onDragEnter={(e) => {
					e.preventDefault();
					if (!disabled) setOver(true);
				}}
				onDragOver={(e) => {
					e.preventDefault();
					if (!disabled && !over) setOver(true);
				}}
				onDragLeave={(e) => {
					if (!e.currentTarget.contains(e.relatedTarget as Node | null))
						setOver(false);
				}}
				onDrop={(e) => {
					e.preventDefault();
					setOver(false);
					take(e.dataTransfer?.files, e.currentTarget);
				}}
				onPaste={(e) => {
					if (!e.clipboardData?.files.length) return;
					e.preventDefault();
					take(e.clipboardData.files, e.currentTarget);
				}}
				className={cn(
					`notchset-focus`,
					"group/zone relative flex h-[172px] cursor-pointer flex-col items-center justify-center gap-2.5 text-foreground transition-[background-color] duration-(--notchset-fade) ease-(--notchset-ease-fade) [--notchset-focus-inset:-6px] data-[over]:bg-[var(--notchset-faceplate,var(--muted))] aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
					className,
				)}>
				<span
					aria-hidden
					className={cn(
						corners,
						"text-[var(--notchset-control-edge,var(--input))] group-hover/zone:text-foreground group-data-[over]/zone:text-foreground motion-reduce:!transition-none",
					)}
					style={{
						inset: over ? 10 : 0,
						transition: `inset 320ms ${over ? POP : TRACE}`,
					}}
				/>
				<span aria-hidden className="relative h-11 w-[52px]">
					{[
						[
							"left-[9px] top-1.5",
							over ? "rotate(-6deg) translate(-6px,2px)" : "rotate(-3deg)",
						],
						[
							"left-[13px] top-1.5",
							over ? "rotate(6deg) translate(6px,2px)" : "rotate(3deg)",
						],
					].map(([pos, t], i) => (
						<span
							key={i}
							className={cn(
								"absolute h-9 w-[30px] border border-solid border-[var(--notchset-control-edge,var(--input))] bg-background motion-reduce:!transition-none",
								pos,
							)}
							style={{ transform: t, transition: `transform 360ms ${SETTLE}` }}
						/>
					))}
					<span
						className="absolute top-1 left-[11px] flex h-9 w-[30px] flex-col items-center justify-center gap-1 border border-solid border-foreground bg-background group-hover/zone:-translate-y-[3px] group-data-[over]/zone:-translate-y-2! motion-reduce:translate-y-0!"
						style={{ transition: `translate 360ms ${SETTLE}` }}>
						<svg width="10" height="10" viewBox="0 0 10 10">
							<path
								d="M5 9 V1.5 M1.8 4.6 L5 1.4 L8.2 4.6"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.2"
							/>
						</svg>
						<span className="h-px w-3 bg-[var(--notchset-control-edge,var(--input))]" />
					</span>
				</span>
				<span className="font-mono text-[11px] font-medium tracking-[0.12em] whitespace-nowrap">
					{over ? overTitle : title}
				</span>
				{description && (
					<span className="text-center text-[13px] text-muted-foreground meta">
						{description}
					</span>
				)}
				{hint && (
					<span className="px-4 text-center font-mono text-[10px] tracking-[0.1em] text-balance text-muted-foreground">
						{hint}
					</span>
				)}
			</div>
			{/* The picker sits beside the zone, not in it: the zone is the one control, with nothing nested. */}
			<input
				ref={input}
				type="file"
				accept={accept}
				multiple={multiple}
				hidden
				tabIndex={-1}
				aria-hidden
				onChange={(e) => {
					take(e.target.files, zone.current);
					e.target.value = "";
				}}
			/>
		</>
	);
}

const ListMounted = React.createContext(false);

/** The uploads, under an ink rule. Rows added after it mounts open in. */
function FileDropzoneList({
	className,
	children,
	"aria-label": ariaLabel = "Uploads",
}: {
	className?: string;
	children: React.ReactNode;
	"aria-label"?: string;
}) {
	const [mounted, setMounted] = React.useState(false);
	React.useEffect(() => {
		const r = requestAnimationFrame(() => setMounted(true));
		return () => cancelAnimationFrame(r);
	}, []);
	return (
		<ListMounted value={mounted}>
			<div
				{...NOTCHSET_ROOT}
				role="list"
				aria-label={ariaLabel}
				data-slot="file-dropzone-list"
				className={cn(
					"border-0 border-t border-solid border-foreground text-foreground",
					className,
				)}>
				{children}
			</div>
		</ListMounted>
	);
}

export type FileStatus =
	| "uploading"
	| "indexing"
	| "ready"
	| "failed"
	| "too-large";

const Node = ({ tone }: { tone: "ink" | "signal" }) => (
	<svg aria-hidden width="7" height="7" viewBox="0 0 7 7">
		<circle
			cx="3.5"
			cy="3.5"
			r="3"
			className={
				tone === "ink"
					? "fill-foreground"
					: "fill-[var(--notchset-signal,var(--destructive))]"
			}
		/>
	</svg>
);

function FileDropzoneItem({
	name,
	size,
	status,
	progress = 0,
	chunks,
	error,
	onRetry,
	onRemove,
}: {
	name: string;
	size: number;
	status: FileStatus;
	/** 0–100 while uploading (and where it stopped, when failed). */
	progress?: number;
	chunks?: number;
	/** The failed or too-large line. */
	error?: string;
	onRetry?: () => void;
	onRemove?: () => void;
}) {
	const mounted = React.useContext(ListMounted);
	const [open, setOpen] = React.useState(!mounted);
	const [leaving, setLeaving] = React.useState(false);
	// Removal reports once, after the fold (a timer, not transitionend, which never fires when the
	// transition is skipped or interrupted).
	const removed = React.useRef(false);
	const latestRemove = useLatest(onRemove);
	React.useEffect(() => {
		if (!leaving) return;
		const t = setTimeout(() => {
			if (removed.current) return;
			removed.current = true;
			latestRemove.current?.();
		}, 300);
		return () => clearTimeout(t);
	}, [leaving, latestRemove]);
	React.useEffect(() => {
		if (open) return;
		const r = requestAnimationFrame(() => setOpen(true));
		return () => cancelAnimationFrame(r);
	}, [open]);
	const shown = open && !leaving;
	const bad = status === "failed" || status === "too-large";
	const ext = (name.split(".").pop() || "FILE").toUpperCase().slice(0, 4);
	return (
		<div
			role="listitem"
			data-slot="file-dropzone-item"
			data-status={status}
			className="relative overflow-hidden border-0 border-b border-solid motion-reduce:!transition-none"
			style={{
				height: shown ? 56 : 0,
				opacity: shown ? 1 : 0,
				borderColor: shown
					? "var(--notchset-rule,var(--border))"
					: "transparent",
				transition: `height 300ms ${TRACE}, opacity 200ms linear, border-color 200ms linear`,
			}}
			inert={leaving || undefined}>
			<div className="flex h-14 items-center gap-3 ps-0.5 pe-1">
				<span
					className={cn(
						"flex size-8 flex-none items-center justify-center border border-solid font-mono text-[10px] font-medium tracking-[0.06em]",
						bad
							? "border-[var(--notchset-signal-text,var(--destructive))] text-[var(--notchset-signal-text,var(--destructive))]"
							: "border-[var(--notchset-rule,var(--border))]",
					)}>
					{ext}
				</span>
				<span className="flex min-w-0 flex-1 flex-col gap-[5px]">
					<span className="truncate font-sans text-[13px] font-medium">
						{name}
					</span>
					<span
						aria-live="polite"
						className="flex items-center gap-[7px] font-mono text-[10px] tracking-[0.05em] whitespace-nowrap text-muted-foreground">
						<span>{formatBytes(size)}</span>
						<span>·</span>
						{status === "uploading" && (
							<span className="flex items-center gap-[5px] text-foreground">
								UPLOADING
								<RollingLabel
									text={`${String(Math.round(progress)).padStart(2, "0")}%`}
									height={12}
									className="text-[10px]"
								/>
							</span>
						)}
						{status === "indexing" && (
							<span className="flex items-center gap-1.5 text-foreground">
								<Scanner height={10} />
								INDEXING
							</span>
						)}
						{status === "ready" && (
							<span className="flex items-center gap-1.5">
								<Node tone="ink" />
								READY ·
								<RollingLabel
									text={(chunks ?? 0).toLocaleString("en-US")}
									height={12}
									className="text-[10px]"
								/>
								CHUNKS
							</span>
						)}
						{bad && (
							<span className="flex min-w-0 items-center gap-1.5 text-[var(--notchset-signal-text,var(--destructive))]">
								<Node tone="signal" />
								<span className="truncate">
									{error ??
										(status === "failed"
											? `CONNECTION LOST AT ${Math.round(progress)}%`
											: "TOO LARGE")}
								</span>
							</span>
						)}
					</span>
				</span>
				{status === "failed" && onRetry && (
					<button
						{...OWN_SOUND}
						type="button"
						onClick={(e) => {
							playCue(e.currentTarget, "tick");
							onRetry();
						}}
						className={cn(
							`notchset-focus`,
							"flex h-7 cursor-pointer items-center gap-1.5 border border-solid border-foreground bg-transparent px-2.5 font-mono text-[11px] font-medium tracking-[0.08em] text-foreground [--notchset-focus-inset:-3px]",
						)}>
						<svg aria-hidden width="10" height="10" viewBox="0 0 12 12">
							<path
								d="M10 6 A4 4 0 1 1 8.6 3 M8.6 0.8 V3.2 H6.2"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.2"
							/>
						</svg>
						RESUME
					</button>
				)}
				{onRemove && (
					<button
						{...OWN_SOUND}
						type="button"
						aria-label={`Remove ${name}`}
						onClick={(e) => {
							playCue(e.currentTarget, "tick");
							if (motionOff(e.currentTarget)) onRemove();
							else setLeaving(true);
						}}
						className={cn(
							`notchset-focus`,
							"flex size-8 flex-none cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-muted-foreground hover:text-foreground [--notchset-focus-inset:-3px]",
						)}>
						<svg aria-hidden width="10" height="10" viewBox="0 0 10 10">
							<path
								d="M1.5 1.5 L8.5 8.5 M8.5 1.5 L1.5 8.5"
								stroke="currentColor"
								strokeWidth="1.2"
							/>
						</svg>
					</button>
				)}
			</div>
			<span
				aria-hidden
				className={cn(
					"absolute start-0 -bottom-px h-0.5",
					status === "failed"
						? "bg-[var(--notchset-signal,var(--destructive))]"
						: "bg-foreground",
				)}
				style={{
					width: `${progress}%`,
					opacity: status === "uploading" || status === "failed" ? 1 : 0,
					transition: `width 900ms ${SETTLE}, opacity 200ms linear, background-color 200ms linear`,
				}}
			/>
		</div>
	);
}

export { FileDropzone, FileDropzoneList, FileDropzoneItem };
