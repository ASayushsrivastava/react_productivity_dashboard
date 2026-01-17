import React, { createContext, useContext, useState, useEffect } from "react";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

type AppContextType = {
  theme: "light" | "dark";
  toggleTheme: () => void;

  username: string;
  setUsername: (name: string) => void;

  notes: string[];
  addNote: (note: string) => void;
  editNote: (i: number, text: string) => void;

  tasks: any[];
  addTask: (title: string) => void;
  toggleTaskDone: (id: string) => void;
};

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const [username, setUsername] = useState("John Doe");

  const [notes, setNotes] = useState<string[]>(() => {
    const saved = localStorage.getItem("my_notes");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleTaskDone = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = (title: string) => {
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, completed: false },
    ]);
  };

  const addNote = (note: string) => setNotes((prev) => [...prev, note]);
  const editNote = (i: number, text: string) =>
    setNotes((prev) => prev.map((n, idx) => (i === idx ? text : n)));

  useEffect(() => {
    localStorage.setItem("my_notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        username,
        setUsername,
        notes,
        addNote,
        editNote,
        tasks,
        addTask,
        toggleTaskDone,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
};
