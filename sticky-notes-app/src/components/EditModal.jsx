import { useCallback, useEffect, useRef, useState } from "react";
import { appendText } from "../utils/notes";
import useDictation from "../hooks/useDictation";
import ColorPicker from "./ColorPicker";
import MicButton from "./MicButton";

export default function EditModal({ note, onSave, onClose, onError }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [color, setColor] = useState(note.color);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef(null);

  const handleText = useCallback((field, text) => {
    if (field === "title") setTitle((t) => appendText(t, text));
    else setContent((c) => appendText(c, text));
  }, []);

  const dictation = useDictation({ onText: handleText, onError });

  const close = useCallback(() => {
    dictation.stop();
    setClosing(true);
    setTimeout(onClose, 160);
  }, [dictation, onClose]);

  const save = () => {
    if (!title.trim() && !content.trim()) {
      onError("A note can't be empty. Add some text or delete the note instead.");
      return;
    }
    dictation.stop();
    setClosing(true);
    setTimeout(() => onSave(note.id, { title: title.trim(), content: content.trim(), color }), 160);
  };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [close]);

  return (
    <div
      className={`backdrop ${closing ? "closing" : ""}`}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Edit note"
        ref={dialogRef}
        style={{ background: color }}
      >
        <div className="field-row">
          <input
            className="composer-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            aria-label="Note title"
            maxLength={120}
          />
          <MicButton
            label="title"
            active={dictation.target === "title"}
            onClick={() => dictation.toggle("title")}
          />
        </div>

        <div className="field-row top">
          <textarea
            className="composer-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a note…"
            aria-label="Note text"
            rows={8}
            autoFocus
          />
          <MicButton
            label="description"
            active={dictation.target === "content"}
            onClick={() => dictation.toggle("content")}
          />
        </div>

        <div className="composer-actions">
          <ColorPicker value={color} onChange={setColor} />
          <div className="spacer" />
          <button type="button" className="btn ghost" onClick={close}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={save}>
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
