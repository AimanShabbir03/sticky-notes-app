import { AlertIcon, CheckIcon } from "./Icons";

export default function Toasts({ toasts }) {
  return (
    <div className="toasts" aria-live="polite" role="status">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          {t.type === "error" ? <AlertIcon width={18} height={18} /> : <CheckIcon width={18} height={18} />}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
