export type note = {
	id: string;
	title: string;
	description: string | null;
	original_filename: string;
	size: number;
	file_type: string;
	download_count: number;
	class_name: string;
	subject_name: string;
};

export type Cls = {
	id: string;
	name: string;
	sort_order: number | null;
	created_at: string;
};

export type Subject = {
	id: string;
	name: string;
	created_at: string;
};
