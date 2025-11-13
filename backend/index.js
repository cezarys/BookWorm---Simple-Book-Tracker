/**
 * Simple Express backend using lowdb (file JSON storage).
 * REST endpoints under /api/books
 */
import express from "express";
import cors from "cors";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { nanoid } from "nanoid";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const file = path.join(__dirname, "db.json");
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function initDB(){
  await db.read();
  db.data ||= { books: [] };
  // if empty, seed demo data
  if (db.data.books.length === 0){
    db.data.books = [
      { id: nanoid(), title: "1984", author: "George Orwell", read: true },
      { id: nanoid(), title: "The Hobbit", author: "J.R.R. Tolkien", read: false },
      { id: nanoid(), title: "Sapiens", author: "Yuval Noah Harari", read: false }
    ];
    await db.write();
  }
}
await initDB();

app.get("/api/health", (req,res)=> res.json({ ok:true }));

app.get("/api/books", async (req,res)=>{
  await db.read();
  res.json(db.data.books);
});

app.post("/api/books", async (req,res)=>{
  const { title, author } = req.body;
  if (!title) return res.status(400).json({ error: "Missing title" });
  const book = { id: nanoid(), title, author: author || "Unknown", read: false };
  db.data.books.push(book);
  await db.write();
  res.status(201).json(book);
});

app.put("/api/books/:id", async (req,res)=>{
  const id = req.params.id;
  await db.read();
  const idx = db.data.books.findIndex(b=>b.id===id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  const updated = { ...db.data.books[idx], ...req.body };
  db.data.books[idx] = updated;
  await db.write();
  res.json(updated);
});

app.delete("/api/books/:id", async (req,res)=>{
  const id = req.params.id;
  await db.read();
  const before = db.data.books.length;
  db.data.books = db.data.books.filter(b=>b.id!==id);
  await db.write();
  res.json({ deleted: before - db.data.books.length });
});

// reset demo data
app.post("/api/reset", async (req,res)=>{
  db.data.books = [
    { id: nanoid(), title: "1984", author: "George Orwell", read: true },
    { id: nanoid(), title: "The Hobbit", author: "J.R.R. Tolkien", read: false },
    { id: nanoid(), title: "Sapiens", author: "Yuval Noah Harari", read: false }
  ];
  await db.write();
  res.json({ ok:true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log("BookWorm backend listening on", PORT));
