import { SearchIcon } from "./Icons";

export default function EmptyState({ searching, query }) {
  if (searching) {
    return (
      <div className="empty">
        <div className="empty-art"><SearchIcon width={34} height={34} /></div>
        <h2>No notes match “{query}”</h2>
        <p>Check the spelling or try a different word.</p>
      </div>
    );
  }
  return (
    <div className="empty">
      <div className="empty-art" aria-hidden="true">
        <span className="mini m1" />
        <span className="mini m2" />
        <span className="mini m3" />
      </div>
      <h2>Your notes will show up here</h2>
      <p>Type in the box above, or tap the microphone and just speak.</p>
    </div>
  );
}
