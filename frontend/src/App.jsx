import React, { useEffect, useState } from "react";
import * as api from "./api";

function BookItem({ book, onToggle, onDelete }){
  return (
    <li className={book.read ? "book read" : "book"}>
      <div>
        <strong>{book.title}</strong>
        <div className="author">{book.author}</div>
      </div>
      <div className="actions">
        <button onClick={()=>onToggle(book)}>{book.read ? "Mark unread" : "Mark read"}</button>
        <button onClick={()=>onDelete(book.id)} className="danger">Delete</button>
      </div>
    </li>
  );
}

export default function App(){
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  async function load(){
    setLoading(true);
    try {
      const data = await api.fetchBooks();
      setBooks(data);
    } catch(e){ console.error(e) }
    setLoading(false);
  }

  useEffect(()=>{ load(); }, []);

  async function handleAdd(e){
    e.preventDefault();
    if (!title.trim()) return;
    const newBook = await api.addBook({ title: title.trim(), author: author.trim() });
    setBooks(prev => [newBook, ...prev]);
    setTitle(""); setAuthor("");
  }

  async function toggleRead(book){
    const updated = await api.updateBook(book.id, { read: !book.read });
    setBooks(prev => prev.map(b => b.id === updated.id ? updated : b));
  }

  async function removeBook(id){
    await api.deleteBook(id);
    setBooks(prev => prev.filter(b => b.id !== id));
  }

  async function resetDemo(){
    await api.resetDemo();
    load();
  }

  return (
    <div className="container">
      <h1>📚 BookWorm</h1>
      <p className="lead">A tiny demo app: track books you want to read.</p>

      <form onSubmit={handleAdd} className="add-form">
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input placeholder="Author (optional)" value={author} onChange={e=>setAuthor(e.target.value)} />
        <button type="submit">Add book</button>
      </form>

      <div className="toolbar">
        <button onClick={load}>Refresh</button>
        <button onClick={resetDemo}>Reset demo</button>
      </div>

      {loading ? <p>Loading…</p> : (
        <ul className="list">
          {books.map(b=>(
            <BookItem key={b.id} book={b} onToggle={toggleRead} onDelete={removeBook} />
          ))}
        </ul>
      )}

      <footer>
        <small>Demo — Backend: Express + lowdb</small>
      </footer>
    </div>
  );
}
