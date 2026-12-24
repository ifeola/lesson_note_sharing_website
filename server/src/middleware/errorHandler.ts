import type { Request, Response, NextFunction } from "express";
import { CustomError } from "../utils/CustomError.ts";

const errorHandler = async (
	err: Error,
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const statusCode = err instanceof CustomError ? err.statusCode : 500;
	const message =
		err instanceof CustomError ? err.message : "Internal server error";

	if (process.env.NODE_ENV === "production") {
		console.log(err.cause);
	}

	return res.status(statusCode).json({
		success: false,
		message,
		...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
	});
};

export default errorHandler;
