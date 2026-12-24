// const Row = () => {
//   return (
//     <div className="eyebrow uppercase grid-table bg-mist py-2 px-4">
// 					<span>Note title</span>
// 					<span>File details</span>
// 					<span>action</span>
// 				</div>
// 				{isPending
// 					? ""
// 					: data?.cls_notes.data.cls_notes.map((note: note) => {
// 							return (
// 								<div className="grid-table py-2 px-4">
// 									<div className="flex items-center gap-2">
// 										<span className="size-8 bg-accent/50 border border-brown-muted/50 rounded-sm grid place-content-center">
// 											<FileText />
// 										</span>
// 										<h5 className="text-h4 md:text-h4 line-clamp-2">
// 											{note.title?.split("_").join(" ")}
// 										</h5>
// 									</div>
// 									<div className="meta">
// 										{file_type(note) ? "PDF" : "DOCX"} · {size(note.size)} ·{" "}
// 										{note.download_count} downloads
// 									</div>
// 									<Link
// 										to={`http://localhost:8080/api/v1/notes/${note.id}/download`}
// 										download
// 										className={
// 											"pressable panel transition-all cursor-pointer w-full py-1 px-2 block text-center"
// 										}>
// 										Download Note
// 									</Link>
// 								</div>
// 							);
// 						})}
//   )
// }
