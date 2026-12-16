import app from "./app.ts";

const runServer = () => {
	const PORT = process.env.PORT || 5000;

	app.listen(PORT, () => {
		console.log(`Server is listening on port: ${PORT}`);
	});
};

runServer();
