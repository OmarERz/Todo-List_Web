// Todo CRUD against the frozen backend.
// POST/PATCH return the FULL todo (incl. description/listId); GETs are slim (handled in listService).

import api from "@/lib/api";
import { CreateTodoRequest, TodoFull, UpdateTodoRequest } from "@/types/api";

/** POST /todo — create a todo (captures description). */
export async function createTodo(body: CreateTodoRequest): Promise<TodoFull> {
  const res = await api.post<TodoFull>("/todo", body);
  return res.data;
}

/**
 * GET /todo/{id} — single todo. The live backend returns the FULL todo here
 * (incl. description/listId) — used by the task-detail screen.
 * (The list-embedded todos in GET /list/{id} remain slim.)
 */
export async function getTodo(id: string): Promise<TodoFull> {
  const res = await api.get<TodoFull>(`/todo/${id}`);
  return res.data;
}

/** PATCH /todo/{id} — partial update; returns the full todo. */
export async function updateTodo(id: string, body: UpdateTodoRequest): Promise<TodoFull> {
  const res = await api.patch<TodoFull>(`/todo/${id}`, body);
  return res.data;
}

/** DELETE /todo/{id}. */
export async function deleteTodo(id: string): Promise<void> {
  await api.delete(`/todo/${id}`);
}

/** Thin wrapper: flip completion (used by optimistic toggle). */
export async function toggleComplete(id: string, completed: boolean): Promise<TodoFull> {
  return updateTodo(id, { completed });
}

export const todoService = {
  createTodo,
  getTodo,
  updateTodo,
  deleteTodo,
  toggleComplete,
};
