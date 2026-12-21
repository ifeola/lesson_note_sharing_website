const apiPaths = {
	classes: {
		GET_CLASSES: "/classes",
	},

	notes: {
		GET_NOTE: (note_id: string) => `/notes/${note_id}`,
		GET_NOTES: () => "/notes",
	},
};

export default apiPaths;
