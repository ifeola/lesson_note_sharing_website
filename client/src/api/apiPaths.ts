const apiPaths = {
	classes: {
		GET_CLASSES: "/classes",
		GET_CLASS: (id: string) => `/classes/${id}`,
		GET_CLASS_NOTE: (id: string) => `/classes/${id}/notes`,
	},

	subjects: {
		GET_SUBJECTS: "/subjects",
	},

	notes: {
		GET_NOTE: (note_id: string) => `/notes/${note_id}`,
		GET_NOTES: () => "/notes",
		UPLOAD_NOTE: "/notes",
	},
};

export default apiPaths;
