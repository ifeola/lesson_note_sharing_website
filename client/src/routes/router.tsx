import Layout from "@/layouts/Layout";
import Class from "@/pages/Class";
import HomePage from "@/pages/Homepage";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
	{
		path: "/",
		Component: Layout,
		children: [
			{ index: true, Component: HomePage },
			{
				path: "/classes/:id/notes",
				Component: Class,
			},
		],
	},
]);

export default router;
