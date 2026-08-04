import { createFileRoute } from "@tanstack/react-router"
import { DragDropProvider } from "@dnd-kit/react"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import { status, statusComplete } from "@/features/tasks/consts"
import { useTasks } from "@/features/tasks/hooks/use.get.tasks.service"
import { useUpdateTask } from "@/features/tasks/hooks/use.update.tasks.service"
import { CreateTaskDialog } from "@/features/tasks/components/CreateTaskDialog"
import { TaskCard } from "@/features/tasks/components/TaskCard"
import { Droppable } from "@/features/tasks/components/Droppable"
import { useQueryClient } from "@tanstack/react-query"
import type { Task } from "@/features/tasks/types"
import DroppableContainer from "./features/tasks/components/DroppableContainer"

export default function App() {
  const getTasks = useTasks()
  const updateTask = useUpdateTask()
  const queryClient = useQueryClient()

  return (
    <DragDropProvider
      onDragEnd={({ canceled, operation }) => {
        if (canceled || !operation.target || !operation.source) return

        const taskId = Number(operation.source.id)
        const newStatus = operation.target.id as (typeof status)[number]

        const tasks = queryClient.getQueryData<Task[]>(["tasks"])
        const currentTask = tasks?.find((task) => task.id === taskId)

        if (!currentTask || currentTask.status === newStatus) return

        updateTask.mutate({
          id: taskId,
          status: newStatus,
        })
      }}
    >
      <div className="grid grid-cols-3 gap-4 p-12">
        {status.map((s) => (
          <DroppableContainer containerStatus={s} />
        ))}
      </div>
    </DragDropProvider>
  )
}
