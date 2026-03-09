import AsyncStorage from '@react-native-async-storage/async-storage';

// Define what a Note looks like
export type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

const NOTES_KEY = 'notes_data';

// Get all notes
export const getNotes = async (): Promise<Note[]> => {
  try {
    const data = await AsyncStorage.getItem(NOTES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('getNotes error:', e);
    return [];
  }
};

// Save all notes (overwrites everything)
export const saveNotes = async (notes: Note[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (e) {
    console.error('saveNotes error:', e);
  }
};

// Add a new note
export const addNote = async (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<Note> => {
  const notes = await getNotes();
  const newNote: Note = {
    ...note,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await saveNotes([newNote, ...notes]);
  return newNote;
};

// Update existing note
export const updateNote = async (updatedNote: Note): Promise<void> => {
  const notes = await getNotes();
  const updated = notes.map((n) =>
    n.id === updatedNote.id
      ? { ...updatedNote, updatedAt: new Date().toISOString() }
      : n
  );
  await saveNotes(updated);
};

// Delete a note
export const deleteNote = async (id: string): Promise<void> => {
  const notes = await getNotes();
  await saveNotes(notes.filter((n) => n.id !== id));
};