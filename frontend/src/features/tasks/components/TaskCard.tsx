import { useDraggable } from "@dnd-kit/react"
import type { Task } from "../types"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import { Button } from "@/shared/components/ui/button"
import { useDeleteTask } from "../hooks/use.delete.tasks.service"
import { TaskDialog } from "./CreateTaskDialog"
import { RiDeleteBinFill } from "@remixicon/react"

export function TaskCard({ task }: { task: Task }) {
  const { ref } = useDraggable({
    id: task.id,
  })
  const deleteTask = useDeleteTask()

  return (
    <Card className="my-2 cursor-move bg-accent" ref={ref}>
      <CardHeader>
        <CardTitle>{task.title}</CardTitle>
        <CardDescription>{task.description}</CardDescription>
        <CardAction>
          <TaskDialog droppableStatus={task.status} task={task} />
          <Button
            onClick={() => deleteTask.mutate({ id: task.id })}
            variant="destructive"
            className="cursor-pointer"
          >
            <RiDeleteBinFill />
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  )
}
