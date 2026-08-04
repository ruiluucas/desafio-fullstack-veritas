import { useDroppable } from "@dnd-kit/react"
import type { ReactNode } from "react"

export function Droppable({
  id,
  children,
}: {
  id: string
  children: ReactNode
}) {
  const { ref } = useDroppable({
    id,
  })

  return (
    <div className="h-full w-full" ref={ref}>
      {children}
    </div>
  )
}
