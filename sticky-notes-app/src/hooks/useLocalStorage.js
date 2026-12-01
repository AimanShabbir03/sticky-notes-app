import { useEffect, useRef, useState } from "react";

// Like useState, but the value is saved to localStorage and restored on load.
// All storage access is wrapped in try/catch (private mode, full storage, bad JSON...).
export default function useLocalStorage(key, initialValue, { validate, onError } = {}) {
  const loadFailed = useRef(false);

  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return initialValue;
      const parsed = JSON.parse(raw);
      return validate ? validate(parsed) : parsed;
    } catch {
      loadFailed.current = true;
      return initialValue;
    }
  });

  useEffect(() => {
    if (loadFailed.current) {
      onError?.("Saved notes couldn't be read, so the app started empty.");
      loadFailed.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      onError?.("Notes couldn't be saved. Browser storage may be full or blocked.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, value]);

  return [value, setValue];
}
