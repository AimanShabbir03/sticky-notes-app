import { DEFAULT_COLOR, NOTE_COLORS } from "./colors";

const VALID_COLORS = NOTE_COLORS.map((c) => c.value);

export function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

// Makes sure data read from localStorage has the shape we expect.
// Anything invalid is dropped instead of crashing the app.
export function sanitizeNotes(data) {
  if (!Array.isArray(data)) return [];
  return data
    .filter((n) => n && typeof n === "object" && typeof n.id === "string")
    .map((n) => ({
      id: n.id,
      title: typeof n.title === "string" ? n.title : "",
      content: typeof n.content === "string" ? n.content : "",
      color: VALID_COLORS.includes(n.color) ? n.color : DEFAULT_COLOR,
      createdAt: Number(n.createdAt) || Date.now(),
      updatedAt: Number(n.updatedAt) || Date.now(),
    }))
    .filter((n) => n.title.trim() || n.content.trim());
}

export function formatDate(timestamp) {
  try {
    return new Date(timestamp).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
    });
  } catch {
    return "";
  }
}

// Joins dictated text onto existing text with a single space.
export function appendText(current, addition) {
  const text = addition.trim();
  if (!text) return current;
  const joined = current.trim() ? `${current.trimEnd()} ${text}` : text;
  return joined.charAt(0).toUpperCase() + joined.slice(1);
}
