const apiPaths = {
	classes: {
		GET_CLASSES: "/classes",
	},

	notes: {
		GET_NOTE: (note_id: string) => `/notes/${note_id}`,
	},
};

export default apiPaths;
