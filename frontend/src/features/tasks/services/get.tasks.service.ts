import api from "@/shared/lib/api"
import type { Task } from "../types"
import type { DefaultApiReturn } from "@/shared/types/api.return.types"

export async function getTasksService() {
  const res = await api<DefaultApiReturn<Task[]>>("/tasks", "GET")
  return res.data
}
