import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteTasksService } from "../services/delete.tasks.service"
import type { Task } from "../types"

export function useDeleteTask() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteTasksService,

    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] })

      const previousTasks = queryClient.getQueryData<Task[]>(["tasks"])

      queryClient.setQueryData<Task[]>(
        ["tasks"],
        (old) => old?.filter((task) => task.id !== id) ?? []
      )

      return { previousTasks }
    },
    onError: (_, __, context) => {
      if (context?.previousTasks)
        queryClient.setQueryData(["tasks"], context.previousTasks)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  })
}
