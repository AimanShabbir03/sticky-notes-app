import { CloseIcon, LogoIcon, SearchIcon } from "./Icons";

export default function Navbar({ query, onQueryChange }) {
  return (
    <header className="navbar">
      <div className="brand">
        <LogoIcon />
        <h1>Sticky Notes</h1>
      </div>

      <div className="search">
        <SearchIcon className="search-icon" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search notes"
          aria-label="Search notes by title or content"
        />
        {query && (
          <button
            type="button"
            className="icon-btn search-clear"
            onClick={() => onQueryChange("")}
            aria-label="Clear search"
          >
            <CloseIcon width={18} height={18} />
          </button>
        )}
      </div>
    </header>
  );
}
