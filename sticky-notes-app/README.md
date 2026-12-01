# Sticky Notes

A Google Keep style notes app built with React + Vite. No backend needed.

## Features
- Add, edit and delete notes (animated)
- Notes saved in `localStorage` (they survive refresh / reopening the browser)
- Responsive masonry grid (CSS columns)
- Voice-to-text for title and description (Web Speech API)
- Search by title or content
- 8 pastel colours, changeable per note
- Empty states, toast messages, graceful error handling

## Setup
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

Build for production: `npm run build` then `npm run preview`.

## Voice input
Uses the browser's Web Speech API. Works in Chrome, Edge and Safari (needs internet and microphone permission). Firefox doesn't support it, and the app shows a friendly message there.

## Project structure
```
src/
  App.jsx                  main state: notes, search, edit, delete, toasts
  components/              Navbar, NoteForm, NoteGrid, NoteCard, EditModal,
                           ColorPicker, MicButton, EmptyState, Toasts, Icons
  hooks/                   useLocalStorage, useSpeechRecognition, useDictation
  utils/                   colors, notes helpers
  styles.css               all styling
```
