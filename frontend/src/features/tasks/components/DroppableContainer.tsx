import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import { status, statusComplete } from "@/features/tasks/consts"
import { CreateTaskDialog } from "@/features/tasks/components/CreateTaskDialog"
import { TaskCard } from "@/features/tasks/components/TaskCard"
import { Droppable } from "@/features/tasks/components/Droppable"
import { useTasks } from "../hooks/use.get.tasks.service"

export default function DroppableContainer({
  containerStatus,
}: {
  containerStatus: (typeof status)[number]
}) {
  const getTasks = useTasks()

  return (
    <Card key={containerStatus}>
      <CardHeader>
        <CardTitle>{statusComplete[containerStatus].title}</CardTitle>
        <CardDescription>
          {statusComplete[containerStatus].description}
        </CardDescription>
        <CardAction>
          <CreateTaskDialog droppableStatus={containerStatus} />
        </CardAction>
      </CardHeader>
      <CardContent className="min-h-32">
        <Droppable key={containerStatus} id={containerStatus}>
          {(getTasks.data?.length ?? 0 > 1) ? (
            getTasks.data
              ?.filter((task) => task.status === containerStatus)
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
  )
}
