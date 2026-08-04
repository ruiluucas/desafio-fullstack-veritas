import api from "@/shared/lib/api"
import type { Task } from "../types"
import type { DefaultApiReturn } from "@/shared/types/api.return.types"

export async function createTasksService(req: Omit<Task, "id">) {
  const res = await api<DefaultApiReturn<Task>, typeof req>(
    "/tasks",
    "POST",
    req
  )
  return res.data
}
