// Backend API types — mirror the frozen Quarkus contract (docs/IMPLEMENTATION_PLAN.md).
// Slim-GET gotcha: todo GETs return only {id,title,completed,dueDate} (no description/listId/createdAt);
// description/listId come back ONLY on POST/PATCH todo. dueDate = ISO LocalDateTime, no timezone.

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: string;
  active: boolean;
  firebaseUuid: string;
}

/** GET /list → [{id,name}] (no counts). */
export interface ListSummary {
  id: string;
  name: string;
}

/** Todo as returned by any GET (slim — no description/listId). */
export interface TodoSummary {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string; // ISO LocalDateTime, e.g. "2026-12-31T23:59:59"
}

/** GET /list/{id} → {id,name,todos:[TodoSummary]}. */
export interface ListDetail {
  id: string;
  name: string;
  todos: TodoSummary[];
}

/** Full todo as returned by POST/PATCH /todo (includes description/listId). */
export interface TodoFull extends TodoSummary {
  description: string;
  listId: string;
  createdAt?: string;
}

// ── Request DTOs ─────────────────────────────────────────────
export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface CreateListRequest {
  name: string;
}

export interface UpdateListRequest {
  name: string;
}

export interface CreateTodoRequest {
  title: string;
  description: string;
  dueDate: string; // ISO LocalDateTime (use toApiDateTime)
  listId: string;
}

export interface UpdateTodoRequest {
  title?: string;
  description?: string;
  completed?: boolean;
  dueDate?: string;
  listId?: string;
}

/** Normalized API error (plain-text bodies → {status,message} in the Axios interceptor). */
export interface ApiError {
  status: number;
  message: string;
}
