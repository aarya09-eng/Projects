import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function handleSave() {
    if (!title.trim() || !content.trim()) {
      alert("Please enter title and content");
      return;
    }

    if (editId !== null) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, title, content } : note,
        ),
      );
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        title,
        content,
      };

      setNotes([...notes, newNote]);
    }

    setTitle("");
    setContent("");
  }

  function handleEdit(note) {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note.id);
  }

  function handleDelete(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <h1>MyNotes 📝</h1>
      <p>Manage your notes easily</p>

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="form">
        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={handleSave}>
          {editId !== null ? "Update Note" : "Add Note"}
        </button>
      </div>

      <div className="notes">
        {filteredNotes.map((note) => (
          <div className="note-card" key={note.id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>

            <button onClick={() => handleEdit(note)}>Edit</button>

            <button onClick={() => handleDelete(note.id)}>Delete</button>
          </div>
        ))}

        {filteredNotes.length === 0 && <p>No notes found.</p>}
      </div>
    </div>
  );
}

export default App;
