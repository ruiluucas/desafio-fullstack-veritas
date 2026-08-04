import { useQuery } from "@tanstack/react-query"
import { getTasksService } from "../services/get.tasks.service"

export function useTasks() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: getTasksService,
  })
}
