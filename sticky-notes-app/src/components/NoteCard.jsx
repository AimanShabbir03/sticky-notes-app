import { formatDate } from "../utils/notes";
import ColorPicker from "./ColorPicker";
import { TrashIcon } from "./Icons";

export default function NoteCard({ note, leaving, onOpen, onDelete, onColorChange }) {
  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(note);
    }
  };

  return (
    <article
      className={`note-card ${leaving ? "leaving" : ""}`}
      style={{ background: note.color }}
      tabIndex={0}
      role="button"
      aria-label={`Edit note: ${note.title || "Untitled"}`}
      onClick={() => onOpen(note)}
      onKeyDown={onKeyDown}
    >
      {note.title && <h2 className="note-title">{note.title}</h2>}
      {note.content && <p className="note-content">{note.content}</p>}

      <footer className="note-footer" onClick={(e) => e.stopPropagation()}>
        <span className="note-date">{formatDate(note.updatedAt)}</span>
        <div className="note-actions">
          <ColorPicker value={note.color} onChange={(c) => onColorChange(note.id, c)} />
          <button
            type="button"
            className="icon-btn danger"
            onClick={() => onDelete(note.id)}
            aria-label="Delete note"
            title="Delete note"
          >
            <TrashIcon />
          </button>
        </div>
      </footer>
    </article>
  );
}
