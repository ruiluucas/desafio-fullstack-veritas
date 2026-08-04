import { createFileRoute } from "@tanstack/react-router"
import { DragDropProvider, useDraggable, useDroppable } from "@dnd-kit/react"
import { type ReactNode } from "react"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import { status, statusComplete } from "@/features/tasks/consts"
import type { Task } from "@/features/tasks/types"
import { useTasks } from "@/features/tasks/hooks/use.get.tasks.service"
import { useUpdateTask } from "@/features/tasks/hooks/use.update.tasks.service"
import { CreateTaskDialog } from "@/features/tasks/components/CreateTaskDialog"
import { TaskCard } from "@/features/tasks/components/TaskCard"
import { Droppable } from "@/features/tasks/components/Droppable"

export const Route = createFileRoute("/")({
  component: Index,
})

function Index() {
  const getTasks = useTasks()
  const updateTask = useUpdateTask()

  return (
    <DragDropProvider
      onDragEnd={({ canceled, operation }) => {
        if (canceled || !operation.target || !operation.source) return

        updateTask.mutate({
          id: Number(operation.source.id),
          status: operation.target.id as (typeof status)[number],
        })
      }}
    >
      <div className="grid grid-cols-3 gap-4 p-12">
        {status.map((s) => (
          <Card key={s}>
            <CardHeader>
              <CardTitle>{statusComplete[s].title}</CardTitle>
              <CardDescription>{statusComplete[s].description}</CardDescription>
              <CardAction>
                <CreateTaskDialog droppableStatus={s} />
              </CardAction>
            </CardHeader>
            <CardContent className="min-h-32">
              <Droppable key={s} id={s}>
                {(getTasks.data?.length ?? 0 > 1) ? (
                  getTasks.data
                    ?.filter((task) => task.status === s)
                    .map((task) => <TaskCard key={task.id} task={task} />)
                ) : (
                  <div className="flex h-full w-full flex-1 items-center justify-center">
                    <i className="mx-auto flex w-min flex-row items-center justify-center rounded-full bg-neutral-700 px-6 py-1 text-neutral-400">
                      Vazio
                    </i>
                  </div>
                )}
              </Droppable>
            </CardContent>
          </Card>
        ))}
      </div>
    </DragDropProvider>
  )
}
