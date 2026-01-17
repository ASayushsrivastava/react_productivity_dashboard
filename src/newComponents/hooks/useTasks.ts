import { useApp } from "../context/AppContext";

export const useTasks = () => {
  const { tasks, addTask, toggleTaskDone } = useApp();
  return { tasks, addTask, toggleTaskDone };
};
