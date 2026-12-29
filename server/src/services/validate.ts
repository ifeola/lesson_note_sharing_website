import * as z from "zod";
export const loginSchema = z.object({
	email: z
		.string()
		.trim()
		.toLowerCase()
		.pipe(z.email("Enter a valid email address")),
	password: z
		.string()
		.min(6, "Password is required")
		.max(24, "Password is too long"),
});

export type LoginInput = z.infer<typeof loginSchema>;
