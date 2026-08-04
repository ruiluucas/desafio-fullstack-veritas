import api from "@/shared/lib/api"
import type { Task } from "../types"

export async function deleteTasksService(req: Pick<Task, "id">) {
  const res = await api<typeof req>(`/tasks/${req.id}`, "DELETE")
  return res.id
}
