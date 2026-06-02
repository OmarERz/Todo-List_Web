// List CRUD against the frozen backend.
// GET /list returns only {id,name}; GET /list/{id} returns {id,name,todos:[slim todo]}.

import api from "@/lib/api";
import {
  CreateListRequest,
  ListDetail,
  ListSummary,
  UpdateListRequest,
} from "@/types/api";

/** GET /list?q= — all (or name-filtered) lists, summary shape only. */
export async function getLists(q?: string): Promise<ListSummary[]> {
  const res = await api.get<ListSummary[]>("/list", {
    params: q ? { q } : undefined,
  });
  return res.data;
}

/** GET /list/{id} — list with its slim todos. */
export async function getListDetail(id: string): Promise<ListDetail> {
  const res = await api.get<ListDetail>(`/list/${id}`);
  return res.data;
}

/** POST /list — create a list. */
export async function createList(body: CreateListRequest): Promise<ListSummary> {
  const res = await api.post<ListSummary>("/list", body);
  return res.data;
}

/** PATCH /list/{id} — rename a list. */
export async function updateList(id: string, body: UpdateListRequest): Promise<ListSummary> {
  const res = await api.patch<ListSummary>(`/list/${id}`, body);
  return res.data;
}

/** DELETE /list/{id} — deletes the list and cascades its todos. */
export async function deleteList(id: string): Promise<void> {
  await api.delete(`/list/${id}`);
}

export const listService = {
  getLists,
  getListDetail,
  createList,
  updateList,
  deleteList,
};
