import type { status } from "./consts"

export type Task = {
  id: number
  title: string
  description: string
  status: (typeof status)[number]
}
