import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_COLOR } from "../utils/colors";
import { appendText } from "../utils/notes";
import useDictation from "../hooks/useDictation";
import ColorPicker from "./ColorPicker";
import MicButton from "./MicButton";
import { PlusIcon } from "./Icons";

export default function NoteForm({ onAdd, onError }) {
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState(DEFAULT_COLOR);
  const formRef = useRef(null);
  const contentRef = useRef(null);

  const handleText = useCallback((field, text) => {
    if (field === "title") setTitle((t) => appendText(t, text));
    else setContent((c) => appendText(c, text));
  }, []);

  const dictation = useDictation({ onText: handleText, onError });

  const reset = () => {
    dictation.stop();
    setTitle("");
    setContent("");
    setColor(DEFAULT_COLOR);
    setExpanded(false);
  };

  const submit = (e) => {
    e?.preventDefault();
    if (!title.trim() && !content.trim()) {
      onError("Add a title or some text before saving.");
      contentRef.current?.focus();
      return;
    }
    onAdd({ title: title.trim(), content: content.trim(), color });
    reset();
  };

  // Clicking outside the open form saves it if it has content, otherwise closes it.
  useEffect(() => {
    if (!expanded) return undefined;
    const onOutside = (e) => {
      if (formRef.current && !formRef.current.contains(e.target)) {
        if (title.trim() || content.trim()) {
          onAdd({ title: title.trim(), content: content.trim(), color });
        }
        reset();
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded, title, content, color]);

  if (!expanded) {
    return (
      <div className="composer collapsed">
        <button
          type="button"
          className="composer-prompt"
          onClick={() => setExpanded(true)}
        >
          <PlusIcon /> <span>Take a note…</span>
        </button>
        <MicButton
          label="a new note"
          active={false}
          onClick={() => {
            setExpanded(true);
            setTimeout(() => dictation.toggle("content"), 0);
          }}
        />
      </div>
    );
  }

  return (
    <form
      className="composer expanded"
      ref={formRef}
      onSubmit={submit}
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
          autoFocus
        />
        <MicButton
          label="title"
          active={dictation.target === "title"}
          onClick={() => dictation.toggle("title")}
        />
      </div>

      <div className="field-row top">
        <textarea
          ref={contentRef}
          className="composer-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a note…"
          aria-label="Note text"
          rows={4}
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
        <button type="button" className="btn ghost" onClick={reset}>
          Cancel
        </button>
        <button type="submit" className="btn primary">
          Add note
        </button>
      </div>
    </form>
  );
}
