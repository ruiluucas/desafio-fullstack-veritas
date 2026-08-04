import api from "@/shared/lib/api"
import type { Task } from "../types"
import type { DefaultApiReturn } from "@/shared/types/api.return.types"

export async function updateTasksService(req: Partial<Task>) {
  const res = await api<DefaultApiReturn<Task>, typeof req>(
    `/tasks/${req.id}`,
    "PUT",
    req
  )
  return res.data
}
