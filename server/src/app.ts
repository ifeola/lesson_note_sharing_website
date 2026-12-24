import express, { type Express } from "express";
import cors, { type CorsOptions } from "cors";
import errorHandler from "./middleware/errorHandler.ts";
import router from "./routes/index.ts";
import helmet from "helmet";

const app: Express = express();

const corsOptions: CorsOptions = {
	origin: (origin, callback) => {
		const allowedOrigins = [
			"http://localhost:5173",
			"https://notte-55wg.onrender.com",
		];
		if (!origin || allowedOrigins.includes(origin)) {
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
app.use(errorHandler);

export default app;
