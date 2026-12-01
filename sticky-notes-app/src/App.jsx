import { useCallback, useMemo, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import { createId, sanitizeNotes } from "./utils/notes";
import Navbar from "./components/Navbar";
import NoteForm from "./components/NoteForm";
import NoteGrid from "./components/NoteGrid";
import EmptyState from "./components/EmptyState";
import EditModal from "./components/EditModal";
import Toasts from "./components/Toasts";

const STORAGE_KEY = "sticky-notes:v1";
const DELETE_ANIMATION_MS = 260;

export default function App() {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "success") => {
    const id = createId();
    setToasts((list) => [...list.slice(-2), { id, message, type }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3200);
  }, []);
  const showError = useCallback((message) => showToast(message, "error"), [showToast]);

  const [notes, setNotes] = useLocalStorage(STORAGE_KEY, [], {
    validate: sanitizeNotes,
    onError: showError,
  });

  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [removingIds, setRemovingIds] = useState([]);

  const addNote = ({ title, content, color }) => {
    const now = Date.now();
    setNotes((prev) => [{ id: createId(), title, content, color, createdAt: now, updatedAt: now }, ...prev]);
    showToast("Note added");
  };

  const updateNote = (id, changes) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...changes, updatedAt: Date.now() } : n)));
  };

  const saveEdit = (id, changes) => {
    updateNote(id, changes);
    setEditingId(null);
    showToast("Note updated");
  };

  const changeColor = (id, color) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, color } : n)));
  };

  const deleteNote = (id) => {
    setRemovingIds((ids) => [...ids, id]);
    setTimeout(() => {
      setNotes((prev) => prev.filter((n) => n.id !== id));
      setRemovingIds((ids) => ids.filter((x) => x !== id));
      showToast("Note deleted");
    }, DELETE_ANIMATION_MS);
  };

  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
  }, [notes, query]);

  const editingNote = notes.find((n) => n.id === editingId);
  const searching = query.trim().length > 0;

  return (
    <>
      <Navbar query={query} onQueryChange={setQuery} />

      <main className="page">
        <NoteForm onAdd={addNote} onError={showError} />

        {visibleNotes.length === 0 ? (
          <EmptyState searching={searching} query={query.trim()} />
        ) : (
          <NoteGrid
            notes={visibleNotes}
            removingIds={removingIds}
            onOpen={(note) => setEditingId(note.id)}
            onDelete={deleteNote}
            onColorChange={changeColor}
          />
        )}
      </main>

      {editingNote && (
        <EditModal
          key={editingNote.id}
          note={editingNote}
          onSave={saveEdit}
          onClose={() => setEditingId(null)}
          onError={showError}
        />
      )}

      <Toasts toasts={toasts} />
    </>
  );
}
