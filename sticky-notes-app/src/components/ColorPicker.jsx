import { useEffect, useRef, useState } from "react";
import { NOTE_COLORS } from "../utils/colors";
import { CheckIcon, PaletteIcon } from "./Icons";

// Palette button that opens a small popover with colour swatches.
export default function ColorPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="color-picker" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change note colour"
        aria-expanded={open}
        title="Change colour"
      >
        <PaletteIcon />
      </button>

      {open && (
        <div className="swatches" role="listbox" aria-label="Note colours">
          {NOTE_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              role="option"
              aria-selected={c.value === value}
              className="swatch"
              style={{ background: c.value }}
              title={c.name}
              aria-label={c.name}
              onClick={() => {
                onChange(c.value);
                setOpen(false);
              }}
            >
              {c.value === value && <CheckIcon width={14} height={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
