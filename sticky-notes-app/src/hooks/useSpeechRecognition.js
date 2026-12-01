import { useCallback, useEffect, useRef, useState } from "react";

const SpeechRecognition =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;

const ERROR_MESSAGES = {
  "not-allowed": "Microphone access was blocked. Allow it in your browser settings and try again.",
  "service-not-allowed": "Microphone access was blocked. Allow it in your browser settings and try again.",
  "no-speech": "No speech heard. Tap the mic and try again.",
  "audio-capture": "No microphone found. Connect one and try again.",
  network: "Voice input needs an internet connection in this browser.",
};

// Thin wrapper around the Web Speech API.
export default function useSpeechRecognition({ onFinalText, lang = "en-US" } = {}) {
  const recognitionRef = useRef(null);
  const callbackRef = useRef(onFinalText);
  callbackRef.current = onFinalText;

  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const supported = Boolean(SpeechRecognition);

  const start = useCallback(() => {
    if (!SpeechRecognition) {
      setError("Voice input isn't supported in this browser. Try Chrome, Edge or Safari.");
      return;
    }
    if (recognitionRef.current) return;

    setError("");
    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        if (event.results[i].isFinal) {
          callbackRef.current?.(event.results[i][0].transcript);
        }
      }
    };
    recognition.onerror = (event) => {
      if (event.error === "aborted") return;
      setError(ERROR_MESSAGES[event.error] || "Voice input stopped unexpectedly. Try again.");
    };
    recognition.onend = () => {
      setListening(false);
      if (recognitionRef.current === recognition) recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setError("Couldn't start voice input. Try again.");
    }
  }, [lang]);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  // Stop listening if the component using this hook disappears.
  useEffect(() => () => recognitionRef.current?.abort(), []);

  const clearError = useCallback(() => setError(""), []);

  return { supported, listening, error, start, stop, clearError };
}
