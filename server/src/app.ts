import express, { type Express } from "express";
import cors, { type CorsOptions } from "cors";
import errorHandler from "./middleware/errorHandler.ts";
import router from "./routes/index.ts";
import helmet from "helmet";
import { toNodeHandler } from "better-auth/node";
import auth from "./utils/auth.ts";

const app: Express = express();

const LOCALHOST_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

const corsOptions: CorsOptions = {
	origin: (origin, callback) => {
		const allowedOrigins = [
			process.env.CLIENT_URL,
			"http://localhost:5173",
			"https://notte-55wg.onrender.com",
		].filter((value): value is string => Boolean(value));

		if (
			!origin ||
			allowedOrigins.includes(origin) ||
			LOCALHOST_ORIGIN.test(origin)
		) {
			callback(null, true);
		} else {
			return callback(null, false);
		}
	},
	credentials: true,
	optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(helmet());
app.use(express.json());
app.use("/api/v1", router);

// Unknown API routes should return JSON instead of Express' HTML 404 page.
app.use((_req, res) => {
	res.status(404).json({
		success: false,
		error: "Route not found",
		message: "Route not found",
	});
});

app.use(errorHandler);

export default app;
