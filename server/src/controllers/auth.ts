import type { Request, Response, NextFunction } from "express";
import { loginSchema } from "../services/validate.ts";
import z from "zod";
import { db } from "../database/db.ts";
import { admins } from "../database/schema.ts";
import { eq } from "drizzle-orm";
import {
	AuthenticationError,
	AuthorizationError,
} from "../utils/CustomError.ts";

const login = async (req: Request, res: Response, next: NextFunction) => {
	const result = loginSchema.safeParse(req.body);

	if (!result.success) {
		return res
			.status(400)
			.json({ errors: z.flattenError(result.error).fieldErrors });
	}

	const { email, password } = result.data;

	const [existing] = await db
		.select({
			id: admins.id,
			fullname: admins.fullname,
			username: admins.username,
			email: admins.email,
			password: admins.password,
		})
		.from(admins)
		.where(eq(admins.email, email));

	if (!existing) {
		return next(new AuthorizationError("Email or password is incorrect."));
	}

	const isValid = password === existing.password;

	if (!isValid) {
		return next(new AuthorizationError("Email or password is incorrect."));
	}

	return res.status(200).json({
		success: true,
		message: "Teacher successfully logged in.",
		data: { teacher: { ...existing, password: "You go wait tire" } },
	});
};

export default login;
