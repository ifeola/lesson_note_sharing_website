import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import axios from "axios";

const MAX_QUERY_RETRIES = 2;

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: (failureCount, error) => {
				if (axios.isAxiosError(error)) {
					const status = error.response?.status;
					// 4xx errors are usually permanent (bad ID, validation, etc.),
					// so fail fast and let the page show its error state.
					if (
						status &&
						status >= 400 &&
						status < 500 &&
						status !== 408 &&
						status !== 429
					) {
						return false;
					}
				}
				return failureCount < MAX_QUERY_RETRIES;
			},
		},
	},
});

createRoot(document.getElementById("root")!).render(
	<QueryClientProvider client={queryClient}>
		<App />
	</QueryClientProvider>,
);
