import Hero from "@/components/Hero";
import {
	FileDropzone,
	FileDropzoneItem,
	FileDropzoneList,
} from "@/components/ui/notchset/file-dropzone";
import { useState } from "react";

type Upload = {
	id: string;
	name: string;
	size: number;
	status: "uploading" | "ready";
};

const Admin = () => {
	// const [fortData, setFormData] = useState({
	// 	description: "",
	// 	class_id: "",
	// 	subject_id: "",
	// });
	const [files, setFiles] = useState<Upload[]>([]);

	return (
		<section>
			<div className="pt-24 md:pt-32">
				<Hero
					copy="Share lesson notes with your class."
					title="Upload a note"
					badge="teacher area"
				/>

				<div className="grid md:grid-cols-3 gap-4 my-section">
					<div className="panel md:col-span-2 p-4">
						<h3 className="text-h3">Note details</h3>
						<div>
							<form action="">
								<FileDropzone
									className="dropzone"
									title="Choose a PDF or DOCX"
									description="Up to 5mb"
									onFiles={(list) =>
										setFiles((f) => [
											...f,
											...list.map((file) => ({
												id: crypto.randomUUID(),
												name: file.name,
												size: file.size,
												status: "uploading" as const,
											})),
										])
									}
								/>
								<FileDropzoneList>
									{files.map((f) => (
										<FileDropzoneItem
											key={f.id}
											name={f.name}
											size={f.size}
											status={f.status}
											progress={100}
											chunks={20}
											onRemove={() =>
												setFiles((all) => all.filter((x) => x.id !== f.id))
											}
										/>
									))}
								</FileDropzoneList>
							</form>
						</div>
					</div>
					<div className="panel md:col-span-1 p-4"></div>
				</div>
			</div>
		</section>
	);
};

export default Admin;
