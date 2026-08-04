import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Task } from "../types"
import { updateTasksService } from "../services/update.tasks.service"

export function useUpdateTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateTasksService,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] })

      const previousTasks = queryClient.getQueryData<Task[]>(["tasks"])

      queryClient.setQueryData<Task[]>(
        ["tasks"],
        (old) =>
          old?.map((task) =>
            task.id === variables.id ? { ...task, ...variables } : task
          ) ?? []
      )

      return { previousTasks }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks"], context.previousTasks)
      }
    },
  })
}
