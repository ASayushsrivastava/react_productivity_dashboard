import { useApp } from "../context/AppContext";

export const useNotes = () => {
  const { notes, addNote, editNote } = useApp();
  return { notes, addNote, editNote };
};
