import { create } from "zustand";
import uuid from "react-native-uuid";
import { getNotes, saveNotes } from "../services/storage";

type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
};

type Store = {
  notes: Note[];
  loadNotes: () => Promise<void>;
  addNote: (title: string, content: string) => Promise<void>;
  updateNote: (id: string, title: string, content: string) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
};

export const useNotesStore = create<Store>((set, get) => ({
  notes: [],

  loadNotes: async () => {
    const stored = await getNotes();
    set({ notes: stored || [] });
  },

  addNote: async (title, content) => {
    const newNote = {
      id: uuid.v4() as string,
      title,
      content,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    const updated = [...get().notes, newNote];
    set({ notes: updated });
    await saveNotes(updated);
  },

  updateNote: async (id, title, content) => {
    const updated = get().notes.map((n) =>
      n.id === id ? { ...n, title, content, updatedAt: Date.now() } : n
    );

    set({ notes: updated });
    await saveNotes(updated);
  },

  deleteNote: async (id) => {
    const updated = get().notes.filter((n) => n.id !== id);
    set({ notes: updated });
    await saveNotes(updated);
  },
}));
