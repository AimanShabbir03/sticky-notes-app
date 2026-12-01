import NoteCard from "./NoteCard";

// Masonry layout is done in CSS (columns), so cards keep their natural height.
export default function NoteGrid({ notes, removingIds, onOpen, onDelete, onColorChange }) {
  return (
    <section className="masonry" aria-label="Your notes">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          leaving={removingIds.includes(note.id)}
          onOpen={onOpen}
          onDelete={onDelete}
          onColorChange={onColorChange}
        />
      ))}
    </section>
  );
}
