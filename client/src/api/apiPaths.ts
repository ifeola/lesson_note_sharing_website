const apiPaths = {
	classes: {
		GET_CLASSES: "/classes",
		GET_CLASS: (id: string) => `/classes/${id}`,
		GET_CLASS_NOTE: (id: string) => `/classes/${id}/notes`,
	},

	notes: {
		GET_NOTE: (note_id: string) => `/notes/${note_id}`,
		GET_NOTES: () => "/notes",
	},
};

export default apiPaths;
