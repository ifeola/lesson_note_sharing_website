import axios from "axios";

export const rawApiUrl = (
	import.meta.env.VITE_API_URL ??
	import.meta.env.API_URL ??
	"https://lesson-note-sharing-website.onrender.com/api/v1"
).replace(/\/+$/, "");

const api = axios.create({
	baseURL: rawApiUrl,
	withCredentials: true,
});

export default api;
