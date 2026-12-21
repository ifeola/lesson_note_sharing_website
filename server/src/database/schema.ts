import {
	index,
	integer,
	pgTable,
	text,
	timestamp,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";

export const classes = pgTable("classes", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: varchar("name", { length: 255 }).unique().notNull(),
	sort_order: integer("sort_order").generatedByDefaultAsIdentity(),
	created_at: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
});

export const subjects = pgTable("subjects", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: varchar("name", { length: 100 }).unique().notNull(),
	created_at: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
});

export const notes = pgTable(
	"notes",
	{
		id: uuid("id").primaryKey().notNull(),
		title: text("title").notNull(),
		description: text("description"),
		original_filename: text("original_filename").notNull(),
		filename: text("filename").notNull(),
		file_type: text("file_type").notNull(),
		file_size: integer("file_size").notNull(),
		download_count: integer("download_count").notNull().default(0),
		checksum: text("checksum"),
		class_id: uuid("class_id")
			.notNull()
			.references(() => classes.id, { onDelete: "restrict" }),
		subject_id: uuid("subject_id")
			.notNull()
			.references(() => subjects.id, { onDelete: "restrict" }),
		created_at: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
		updated_at: timestamp("updated_at", { withTimezone: true })
			.notNull()
			.defaultNow()
			.$onUpdate(() => new Date()),
	},
	(t) => [
		index("notes_class_id_idx").on(t.class_id),
		index("notes_subject_id_idx").on(t.subject_id),
		index("notes_created_at_idx").on(t.created_at),
	],
);

export const admins = pgTable("admins", {
	id: uuid("id").primaryKey().defaultRandom(),
	fullname: text("fullname").notNull(),
	username: varchar("username", { length: 100 }).notNull().unique(),
	email: text("email").notNull().unique(),
	password: text("password").notNull(),
	created_at: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
	updated_at: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});
