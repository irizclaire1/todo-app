// lib/todos.ts
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp,
    Timestamp,
    updateDoc,
    where,
} from "firebase/firestore";
import { db } from "./firebase";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  uid: string;
  createdAt: Timestamp | null;
}

const COLLECTION = "todos";

/** Subscribe to real-time todos for the current user only */
export function subscribeTodos(uid: string, callback: (todos: Todo[]) => void) {
  const q = query(
    collection(db, COLLECTION),
    where("uid", "==", uid),
    orderBy("createdAt", "desc"),
  );
  return onSnapshot(q, (snapshot) => {
    const todos: Todo[] = snapshot.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Todo, "id">),
    }));
    callback(todos);
  });
}

/** Add a new todo scoped to the user */
export async function addTodo(uid: string, text: string) {
  await addDoc(collection(db, COLLECTION), {
    text: text.trim(),
    completed: false,
    uid,
    createdAt: serverTimestamp(),
  });
}

/** Toggle completed state */
export async function toggleTodo(id: string, completed: boolean) {
  await updateDoc(doc(db, COLLECTION, id), { completed: !completed });
}

/** Delete a todo */
export async function deleteTodo(id: string) {
  await deleteDoc(doc(db, COLLECTION, id));
}
