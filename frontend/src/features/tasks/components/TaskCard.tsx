import { useDraggable } from "@dnd-kit/react"
import type { Task } from "../types"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"

export function TaskCard({ task }: { task: Task }) {
  const { ref } = useDraggable({
    id: task.id,
  })

  return (
    <Card className="cursor-move" ref={ref}>
      <CardHeader>
        <CardTitle>{task.title}</CardTitle>
        <CardDescription>{task.description}</CardDescription>
      </CardHeader>
    </Card>
  )
}
