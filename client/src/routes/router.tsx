import Layout from "@/layouts/Layout";
import HomePage from "@/pages/Homepage";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
	{
		path: "/",
		Component: Layout,
		children: [{ index: true, Component: HomePage }],
	},
]);

export default router;
