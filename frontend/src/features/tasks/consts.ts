export const status = ["to_do", "in_progress", "done"] as const

export const statusComplete: Record<
  (typeof status)[number],
  {
    title: string
    description: string
  }
> = {
  to_do: {
    title: "A Fazer",
    description: "Tarefas aguardando para serem iniciadas.",
  },
  in_progress: {
    title: "Em Progresso",
    description: "Tarefas que estão sendo executadas no momento.",
  },
  done: {
    title: "Concluído",
    description: "Tarefas finalizadas e entregues com sucesso.",
  },
}
