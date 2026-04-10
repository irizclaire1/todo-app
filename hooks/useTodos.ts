// hooks/useTodos.ts
import { useAuth } from "@/context/AuthContext";
import {
    addTodo,
    deleteTodo,
    subscribeTodos,
    Todo,
    toggleTodo,
} from "@/lib/todos";
import { useEffect, useState } from "react";

export function useTodos() {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeTodos(user.uid, (data) => {
      setTodos(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  const add = async (text: string) => {
    if (!text.trim() || !user) return;
    try {
      await addTodo(user.uid, text);
    } catch {
      setError("Failed to add todo");
    }
  };

  const toggle = async (id: string, completed: boolean) => {
    try {
      await toggleTodo(id, completed);
    } catch {
      setError("Failed to update todo");
    }
  };

  const remove = async (id: string) => {
    try {
      await deleteTodo(id);
    } catch {
      setError("Failed to delete todo");
    }
  };

  return { todos, loading, error, add, toggle, remove };
}
