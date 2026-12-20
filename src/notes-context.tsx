import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Note } from './types';

const NOTES_KEY = 'notesapp:notes';
const BIN_KEY = 'notesapp:deleted-notes';

interface NotesContextValue {
  notes: Note[];
  deletedNotes: Note[];
  loaded: boolean;
  getNote: (id: string) => Note | undefined;
  getDeletedNote: (id: string) => Note | undefined;
  addNote: (title: string, body: string) => Note;
  updateNote: (id: string, title: string, body: string) => void;
  deleteNote: (id: string) => void;
  restoreNote: (id: string) => void;
  permanentlyDeleteNote: (id: string) => void;
  emptyBin: () => void;
}

const NotesContext = createContext<NotesContextValue | undefined>(undefined);

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [deletedNotes, setDeletedNotes] = useState<Note[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [savedNotes, savedBin] = await Promise.all([
          AsyncStorage.getItem(NOTES_KEY),
          AsyncStorage.getItem(BIN_KEY),
        ]);
        if (savedNotes) setNotes(JSON.parse(savedNotes));
        if (savedBin) setDeletedNotes(JSON.parse(savedBin));
      } catch (error) {
        console.warn('Could not load notes:', error);
      } finally {
        setLoaded(true);
      }
    }
    load();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.multiSet([
      [NOTES_KEY, JSON.stringify(notes)],
      [BIN_KEY, JSON.stringify(deletedNotes)],
    ]).catch(error => console.warn('Could not save notes:', error));
  }, [notes, deletedNotes, loaded]);

  function getNote(id: string) {
    return notes.find(note => note.id === id);
  }

  // NEW: find a note that is inside the bin
  function getDeletedNote(id: string) {
    return deletedNotes.find(note => note.id === id);
  }

  function addNote(title: string, body: string) {
    const note: Note = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title, body, updatedAt: Date.now() };
    setNotes(previous => [note, ...previous]);
    return note;
  }

  function updateNote(id: string, title: string, body: string) {
    setNotes(previous => previous.map(note => note.id === id ? { ...note, title, body, updatedAt: Date.now() } : note));
  }

  function deleteNote(id: string) {
    const note = notes.find(item => item.id === id);
    if (!note) return;
    setNotes(previous => previous.filter(item => item.id !== id));
    setDeletedNotes(previous => [{ ...note, deletedAt: Date.now() }, ...previous]);
  }

  function restoreNote(id: string) {
    const note = deletedNotes.find(item => item.id === id);
    if (!note) return;
    const { deletedAt, ...restored } = note;
    setDeletedNotes(previous => previous.filter(item => item.id !== id));
    setNotes(previous => [{ ...restored, updatedAt: Date.now() }, ...previous]);
  }

  function permanentlyDeleteNote(id: string) {
    setDeletedNotes(previous => previous.filter(item => item.id !== id));
  }

  function emptyBin() {
    setDeletedNotes([]);
  }

  return (
    <NotesContext.Provider
      value={{ notes, deletedNotes, loaded, getNote, getDeletedNote, addNote, updateNote, deleteNote, restoreNote, permanentlyDeleteNote, emptyBin }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) throw new Error('useNotes must be used within NotesProvider');
  return context;
}