import { DragDropProvider } from "@dnd-kit/react"
import { status } from "@/features/tasks/consts"
import { useUpdateTask } from "@/features/tasks/hooks/use.update.tasks.service"
import { useQueryClient } from "@tanstack/react-query"
import type { Task } from "@/features/tasks/types"
import DroppableContainer from "./features/tasks/components/DroppableContainer"

export default function App() {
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
      <div className="p-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Quadro de Tarefas</h1>
          <p className="text-muted-foreground">
            Arraste e solte as tarefas entre as colunas para atualizar o status.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {status.map((s) => (
            <DroppableContainer key={s} containerStatus={s} />
          ))}
        </div>
      </div>
    </DragDropProvider>
  )
}
