import axios from "axios";

export const rawApiUrl = (
	import.meta.env.API_URL ??
	import.meta.env.VITE_API_URL ??
	"https://lesson-note-sharing-website.onrender.com/api/v1"
).replace(/\/+$/, "");

export const API_URL = rawApiUrl.endsWith("/api/v1")
	? rawApiUrl
	: `${rawApiUrl}/api/v1`;

const api = axios.create({
	baseURL: API_URL,
	withCredentials: true,
});

export default api;
