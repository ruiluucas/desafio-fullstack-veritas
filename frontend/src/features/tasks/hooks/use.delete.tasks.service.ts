import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Task } from "../types"
import { deleteTasksService } from "../services/delete.tasks.service"

export function useDeleteTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteTasksService,
    onSuccess: (_, { id }) =>
      queryClient.setQueryData<Task[]>(
        ["tasks"],
        (o) => o?.filter((task) => task.id !== id) ?? []
      ),
  })
}
