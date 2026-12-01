import { useCallback, useEffect, useRef, useState } from "react";
import useSpeechRecognition from "./useSpeechRecognition";

// Lets one form dictate into several fields (e.g. "title" and "content").
// Only one microphone can be active at a time.
export default function useDictation({ onText, onError }) {
  const [target, setTarget] = useState(null);
  const targetRef = useRef(null);

  const speech = useSpeechRecognition({
    onFinalText: (text) => {
      if (targetRef.current) onText(targetRef.current, text);
    },
  });

  const { error, clearError, listening, start, stop } = speech;

  useEffect(() => {
    if (error) {
      onError?.(error);
      clearError();
      setTarget(null);
      targetRef.current = null;
    }
  }, [error, clearError, onError]);

  useEffect(() => {
    if (!listening) {
      setTarget(null);
      targetRef.current = null;
    }
  }, [listening]);

  const toggle = useCallback(
    (field) => {
      if (!speech.supported) {
        onError?.("Voice input isn't supported in this browser. Try Chrome, Edge or Safari.");
        return;
      }
      if (listening && targetRef.current === field) {
        stop();
        return;
      }
      targetRef.current = field;
      setTarget(field);
      if (!listening) start();
    },
    [speech.supported, listening, start, stop, onError]
  );

  return { toggle, stop, listening, target, supported: speech.supported };
}
