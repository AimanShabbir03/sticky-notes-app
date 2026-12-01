import { MicIcon } from "./Icons";

export default function MicButton({ active, onClick, label }) {
  return (
    <button
      type="button"
      className={`icon-btn mic-btn ${active ? "recording" : ""}`}
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? `Stop dictating ${label}` : `Dictate ${label}`}
      title={active ? "Stop recording" : `Dictate ${label}`}
    >
      <MicIcon />
      {active && <span className="rec-label">Listening</span>}
    </button>
  );
}
