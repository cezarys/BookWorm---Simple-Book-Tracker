import axios from "axios";
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  timeout: 5000
});

export async function fetchBooks(){ const res = await API.get("/books"); return res.data; }
export async function addBook(payload){ const res = await API.post("/books", payload); return res.data; }
export async function updateBook(id, payload){ const res = await API.put(`/books/${id}`, payload); return res.data; }
export async function deleteBook(id){ const res = await API.delete(`/books/${id}`); return res.data; }
export async function resetDemo(){ const res = await API.post("/reset"); return res.data; }
