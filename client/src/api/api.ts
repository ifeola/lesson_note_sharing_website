import axios from "axios";

const rawApiUrl = (
	import.meta.env.VITE_API_URL ??
	import.meta.env.API_URL ??
	"http://localhost:8080/api/v1"
).replace(/\/+$/, "");

const api = axios.create({
	baseURL: rawApiUrl,
});

export default api;
