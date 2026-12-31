import api from "@/api/api";
import apiPaths from "@/api/apiPaths";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
	FileDropzone,
	FileDropzoneItem,
	FileDropzoneList,
	formatBytes,
} from "@/components/ui/notchset/file-dropzone";
import type { Cls, Subject } from "@/types/types";
import { size } from "@/utils/utils";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = [".pdf", ".docx"];
const ACCEPT_ATTR =
	".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

type UploadStatus = "idle" | "uploading" | "failed" | "too-large";

const getFileExtension = (name: string) => {
	const index = name.lastIndexOf(".");
	return index >= 0 ? name.slice(index).toLowerCase() : "";
};

const getErrorMessage = (err: unknown, fallback: string) => {
	if (axios.isAxiosError(err)) {
		const data = err.response?.data as
			| { error?: unknown; message?: unknown }
			| undefined;
		if (typeof data?.error === "string" && data.error) return data.error;
		if (typeof data?.message === "string" && data.message) return data.message;
		if (err.code === "ERR_NETWORK") {
			return "Cannot reach the server. Check your connection and try again.";
		}
	}
	return fallback;
};

const Admin = () => {
	const queryClient = useQueryClient();

	const {
		data: classes = [],
		isPending: isClassesPending,
		isError: isClassesError,
		refetch: refetchClasses,
	} = useQuery({
		queryKey: ["classes"],
		queryFn: async () => {
			const response = await api.get(apiPaths.classes.GET_CLASSES);
			return (response?.data?.classes ?? []) as Cls[];
		},
		staleTime: 1000 * 60 * 5,
	});

	const {
		data: subjects = [],
		isPending: isSubjectsPending,
		isError: isSubjectsError,
		refetch: refetchSubjects,
	} = useQuery({
		queryKey: ["subjects"],
		queryFn: async () => {
			const response = await api.get(apiPaths.subjects.GET_SUBJECTS);
			return (response?.data?.subjects ?? []) as Subject[];
		},
		staleTime: 1000 * 60 * 5,
	});

	const [file, setFile] = useState<File | null>(null);
	const [status, setStatus] = useState<UploadStatus>("idle");
	const [progress, setProgress] = useState(0);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");
	const [fields, setFields] = useState({
		title: "",
		description: "",
		class_id: "",
		subject_id: "",
	});

	const isUploading = status === "uploading";
	const classItems = classes.map((cls) => ({
		value: cls.id,
		label: cls.name.toUpperCase(),
	}));
	const subjectItems = subjects.map((subject) => ({
		value: subject.id,
		label: subject.name,
	}));

	const selectedClass = classes.find((cls) => cls.id === fields.class_id);
	const selectedSubject = subjects.find((s) => s.id === fields.subject_id);

	const removeFile = () => {
		if (isUploading) return;
		setFile(null);
		setStatus("idle");
		setProgress(0);
		setError("");
	};

	const resetForm = () => {
		if (isUploading) return;
		setFile(null);
		setStatus("idle");
		setProgress(0);
		setError("");
		setSuccess("");
		setFields({ title: "", description: "", class_id: "", subject_id: "" });
	};

	const handleFiles = (list: File[]) => {
		const nextFile = list[0];
		if (!nextFile) return;

		setSuccess("");
		setError("");
		setProgress(0);

		const ext = getFileExtension(nextFile.name);
		if (!ACCEPTED_EXTENSIONS.includes(ext)) {
			setFile(null);
			setStatus("idle");
			setError("Only PDF and DOCX files are allowed.");
			return;
		}

		setFile(nextFile);
		if (nextFile.size > MAX_UPLOAD_BYTES) {
			setStatus("too-large");
			setError("This file is larger than 5 MB. Choose a smaller file.");
			return;
		}
		setStatus("idle");
	};

	const uploadNote = async () => {
		if (isUploading) return;
		if (!file) {
			setSuccess("");
			setError("Choose a PDF or DOCX file first.");
			return;
		}
		if (status === "too-large") {
			setError("This file is larger than 5 MB. Choose a smaller file.");
			return;
		}
		if (!ACCEPTED_EXTENSIONS.includes(getFileExtension(file.name))) {
			setError("Only PDF and DOCX files are allowed.");
			return;
		}
		if (!fields.class_id || !fields.subject_id) {
			setError("Choose a class and a subject first.");
			return;
		}

		const formData = new FormData();
		formData.append("note", file);
		formData.append("class_id", fields.class_id);
		formData.append("subject_id", fields.subject_id);

		const title = fields.title.trim();
		const description = fields.description.trim();
		if (title) formData.append("title", title);
		if (description) formData.append("description", description);

		setError("");
		setSuccess("");
		setProgress(0);
		setStatus("uploading");

		try {
			const response = await api.post(apiPaths.notes.UPLOAD_NOTE, formData, {
				onUploadProgress: (event) => {
					if (event.total) {
						setProgress(
							Math.min(99, Math.round((event.loaded / event.total) * 100)),
						);
					}
				},
			});

			const uploadedTitle = response.data?.note?.title || file.name || title;
			setProgress(100);
			setStatus("idle");
			setFile(null);
			setSuccess(`“${uploadedTitle}” was uploaded successfully.`);
			void queryClient.invalidateQueries({ queryKey: ["notes"] });
			void queryClient.invalidateQueries({ queryKey: ["class"] });
		} catch (err) {
			setStatus("failed");
			setProgress(0);
			setError(getErrorMessage(err, "Upload failed. Please try again."));
		}
	};

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		void uploadNote();
	};

	const canSubmit = Boolean(file) && !isUploading && status !== "too-large";
	const hasFormContent =
		Boolean(file) ||
		Boolean(fields.title) ||
		Boolean(fields.description) ||
		Boolean(fields.class_id) ||
		Boolean(fields.subject_id);

	return (
		<div className="pt-16 md:pt-20">
			<Section className="bg-forest p-4 py-section">
				<Hero
					copy="Share lesson notes with your class."
					title="Upload a note"
					badge="teacher area"
				/>
			</Section>

			<Section className="bg-cream/90 backdrop-blur-md p-4 py-section">
				<div className="grid md:grid-cols-3 gap-4 items-start">
					<div className="panel md:col-span-2 p-4 md:p-6">
					<h3 className="text-h3 mb-4">Note details</h3>
					<form onSubmit={handleSubmit} className="space-y-5" noValidate>
						<FileDropzone
							className="dropzone"
							title="Choose a PDF or DOCX"
							description="Up to 5 MB"
							hint="PDF or DOCX · one file at a time"
							accept={ACCEPT_ATTR}
							multiple={false}
							disabled={isUploading}
							onFiles={handleFiles}
							onReject={() => {
								setSuccess("");
								setError("Only PDF and DOCX files are allowed.");
							}}
						/>

						{file && status === "idle" && (
							<FileDropzoneList>
								<div
									role="listitem"
									className="flex h-14 items-center gap-3 border-b border-forest/20 px-0.5">
									<span className="flex size-8 flex-none items-center justify-center border border-forest font-mono text-[10px] font-medium tracking-[0.06em]">
										{getFileExtension(file.name)
											.replace(".", "")
											.toUpperCase() || "FILE"}
									</span>
									<span className="flex min-w-0 flex-1 flex-col gap-0.75">
										<span className="truncate font-sans text-[13px] font-medium">
											{file.name}
										</span>
										<span className="font-mono text-[10px] tracking-wider text-brown-muted">
											{formatBytes(file.size)} · READY TO UPLOAD
										</span>
									</span>
									<button
										type="button"
										aria-label={`Remove ${file.name}`}
										onClick={removeFile}
										className="flex size-8 flex-none cursor-pointer items-center justify-center text-brown-muted hover:text-forest">
										<X className="size-4" />
									</button>
								</div>
							</FileDropzoneList>
						)}

						{file && status !== "idle" && (
							<FileDropzoneList>
								<FileDropzoneItem
									name={file.name}
									size={file.size}
									status={status}
									progress={progress}
									error={
										status === "failed" || status === "too-large"
											? error || undefined
											: undefined
									}
									onRetry={
										status === "failed" ? () => void uploadNote() : undefined
									}
									onRemove={isUploading ? undefined : removeFile}
								/>
							</FileDropzoneList>
						)}

						<div className="space-y-1.5">
							<label htmlFor="note-title" className="eyebrow text-forest block">
								Title{" "}
								<span className="normal-case tracking-normal text-brown-muted">
									(optional)
								</span>
							</label>
							<Input
								id="note-title"
								value={fields.title}
								onChange={(e) =>
									setFields((prev) => ({ ...prev, title: e.target.value }))
								}
								placeholder="e.g. Algebra revision notes"
								maxLength={200}
								disabled={isUploading}
								className="h-11 md:h-12 rounded-md border-2 border-forest bg-cream px-3 text-base text-forest placeholder:text-brown-muted/70 focus-visible:border-forest focus-visible:ring-forest/25"
							/>
						</div>

						<div className="grid sm:grid-cols-2 gap-4">
							<div className="space-y-1.5">
								<span className="eyebrow text-forest block">Class</span>
								{isClassesPending ? (
									<div
										className="h-11 md:h-12 animate-pulse rounded-md bg-sand-deep"
										aria-label="Loading classes"
									/>
								) : isClassesError ? (
									<div
										role="alert"
										className="flex items-center justify-between gap-2 border border-danger/40 bg-danger/5 px-3 py-2 text-sm text-danger">
										<span>Couldn't load classes.</span>
										<button
											type="button"
											onClick={() => void refetchClasses()}
											className="font-semibold underline cursor-pointer">
											Retry
										</button>
									</div>
								) : classes.length === 0 ? (
									<p className="text-sm text-brown-muted">
										No classes are available yet.
									</p>
								) : (
									<Select
										items={classItems}
										value={fields.class_id}
										onValueChange={(value) =>
											setFields((prev) => ({
												...prev,
												class_id: value ?? "",
											}))
										}
										disabled={isUploading}>
										<SelectTrigger
											aria-label="Class"
											disabled={isUploading}
											className="w-full h-11 md:h-12 rounded-md border-2 border-forest bg-cream px-3 text-base text-forest focus-visible:border-forest focus-visible:ring-forest/25">
											<SelectValue placeholder="Select a class" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												{classes.map((cls) => (
													<SelectItem key={cls.id} value={cls.id}>
														{cls.name.toUpperCase()}
													</SelectItem>
												))}
											</SelectGroup>
										</SelectContent>
									</Select>
								)}
							</div>

							<div className="space-y-1.5">
								<span className="eyebrow text-forest block">Subject</span>
								{isSubjectsPending ? (
									<div
										className="h-11 md:h-12 animate-pulse rounded-md bg-sand-deep"
										aria-label="Loading subjects"
									/>
								) : isSubjectsError ? (
									<div
										role="alert"
										className="flex items-center justify-between gap-2 border border-danger/40 bg-danger/5 px-3 py-2 text-sm text-danger">
										<span>Couldn't load subjects.</span>
										<button
											type="button"
											onClick={() => void refetchSubjects()}
											className="font-semibold underline cursor-pointer">
											Retry
										</button>
									</div>
								) : subjects.length === 0 ? (
									<p className="text-sm text-brown-muted">
										No subjects are available yet.
									</p>
								) : (
									<Select
										items={subjectItems}
										value={fields.subject_id}
										onValueChange={(value) =>
											setFields((prev) => ({
												...prev,
												subject_id: value ?? "",
											}))
										}
										disabled={isUploading}>
										<SelectTrigger
											aria-label="Subject"
											disabled={isUploading}
											className="w-full h-11 md:h-12 rounded-md border-2 border-forest bg-cream px-3 text-base text-forest focus-visible:border-forest focus-visible:ring-forest/25">
											<SelectValue placeholder="Select a subject" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												{subjects.map((subject) => (
													<SelectItem key={subject.id} value={subject.id}>
														{subject.name}
													</SelectItem>
												))}
											</SelectGroup>
										</SelectContent>
									</Select>
								)}
							</div>
						</div>

						<div className="space-y-1.5">
							<label
								htmlFor="note-description"
								className="eyebrow text-forest block">
								Description{" "}
								<span className="normal-case tracking-normal text-brown-muted">
									(optional)
								</span>
							</label>
							<Textarea
								id="note-description"
								value={fields.description}
								onChange={(e) =>
									setFields((prev) => ({
										...prev,
										description: e.target.value,
									}))
								}
								placeholder="What does this note cover?"
								rows={3}
								maxLength={1000}
								disabled={isUploading}
								className="min-h-24 rounded-md border-2 border-forest bg-cream px-3 py-2 text-base text-forest placeholder:text-brown-muted/70 focus-visible:border-forest focus-visible:ring-forest/25"
							/>
						</div>

						{error && (
							<p
								role="alert"
								className="flex items-start gap-2 border-2 border-danger/40 bg-danger/5 px-3 py-2 text-sm text-danger">
								<AlertCircle className="mt-0.5 size-4 shrink-0" /> {error}
							</p>
						)}

						{success && (
							<p
								role="status"
								className="flex items-start gap-2 border-2 border-forest/30 bg-sage px-3 py-2 text-sm text-sage-ink">
								<CheckCircle2 className="mt-0.5 size-4 shrink-0" /> {success}
							</p>
						)}

						<div className="flex flex-wrap items-center gap-3 pt-1">
							<button
								type="submit"
								disabled={!canSubmit}
								className="pressable border-2 border-forest bg-forest text-cream shadow-hard-sm px-5 py-2.5 text-link font-semibold cursor-pointer disabled:pointer-events-none disabled:opacity-50">
								{isUploading
									? `Uploading… ${Math.round(progress)}%`
									: "Upload note"}
							</button>
							{hasFormContent && !isUploading && (
								<button
									type="button"
									onClick={resetForm}
									className="panel pressable px-4 py-2.5 text-link font-semibold text-forest cursor-pointer">
									Clear form
								</button>
							)}
						</div>
					</form>
				</div>

				<aside className="panel md:col-span-1 p-4 md:p-6 space-y-4">
					<div>
						<p className="eyebrow text-brown-muted">Upload summary</p>
						<h3 className="text-h3 mt-1">Ready to share?</h3>
					</div>

					<dl className="space-y-3 text-sm">
						<div className="flex items-start justify-between gap-3 border-b border-forest/15 pb-2">
							<dt className="meta shrink-0">File</dt>
							<dd className="min-w-0 truncate text-right font-medium">
								{file ? (
									file.name
								) : (
									<span className="font-normal text-brown-muted">
										None selected
									</span>
								)}
							</dd>
						</div>
						<div className="flex items-center justify-between gap-3 border-b border-forest/15 pb-2">
							<dt className="meta">Size</dt>
							<dd>{file ? size(file.size) : "—"}</dd>
						</div>
						<div className="flex items-center justify-between gap-3 border-b border-forest/15 pb-2">
							<dt className="meta">Class</dt>
							<dd>{selectedClass?.name.toUpperCase() ?? "—"}</dd>
						</div>
						<div className="flex items-center justify-between gap-3 border-b border-forest/15 pb-2">
							<dt className="meta">Subject</dt>
							<dd className="text-right">{selectedSubject?.name ?? "—"}</dd>
						</div>
					</dl>

					<div className="border-t border-forest/15 pt-4 space-y-2 text-sm text-brown-muted">
						<p>
							<span className="font-semibold text-forest">Accepted:</span> PDF
							or DOCX
						</p>
						<p>
							<span className="font-semibold text-forest">Max size:</span> 5 MB
						</p>
						<p>
							Add a clear title and description so students can find the note in
							search.
						</p>
					</div>
				</aside>
				</div>
			</Section>
		</div>
	);
};

export default Admin;
