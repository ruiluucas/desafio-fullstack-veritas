import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Task } from "../types"
import { createTasksService } from "../services/create.tasks.service"

export function useCreateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTasksService,
    onSuccess: (task) =>
      queryClient.setQueryData<Task[]>(["tasks"], (old) =>
        old ? [...old, task] : [task]
      ),
  })
}
