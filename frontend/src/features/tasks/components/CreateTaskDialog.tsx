import { useState } from "react"
import { useForm } from "@tanstack/react-form"

import { status, statusComplete } from "../consts"
import type { Task } from "../types"

import { Button } from "@/shared/components/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/shared/components/ui/combobox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog"
import { Field, FieldGroup } from "@/shared/components/ui/field"
import { Input } from "@/shared/components/ui/input"
import { Label } from "@/shared/components/ui/label"
import { useCreateTask } from "../hooks/use.create.tasks.service"
import { useUpdateTask } from "../hooks/use.update.tasks.service"

export function TaskDialog({
  droppableStatus,
  task,
}: {
  droppableStatus: (typeof status)[number]
  task?: Task
}) {
  const [open, setOpen] = useState(false)
  const createTask = useCreateTask()
  const updateTask = useUpdateTask()

  const form = useForm({
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      status: task?.status ?? droppableStatus,
    } satisfies Omit<Task, "id">,
    onSubmit: async ({ value }) => {
      if (task) {
        await updateTask.mutateAsync({
          id: task.id,
          title: value.title,
          description: value.description,
          status: value.status,
        })
      } else {
        await createTask.mutateAsync({
          title: value.title,
          description: value.description,
          status: value.status,
        })
      }

      form.reset()
      setOpen(false)
    },
  })

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) form.reset()
      }}
    >
      <DialogTrigger
        render={
          task ? (
            <Button
              variant="outline"
              className="cursor-pointer font-bold text-white"
            >
              Editar
            </Button>
          ) : (
            <Button className="cursor-pointer font-bold text-white">+</Button>
          )
        }
      />
      <DialogContent className="sm:max-w-sm">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
        >
          <DialogHeader>
            <DialogTitle>Criar tarefa</DialogTitle>
          </DialogHeader>

          <FieldGroup className="gap-5 py-4">
            <form.Field
              name="title"
              validators={{
                onChange: ({ value }) =>
                  !value.trim() ? "O título é obrigatório" : undefined,
                onBlur: ({ value }) =>
                  !value.trim() ? "O título é obrigatório" : undefined,
              }}
            >
              {(field) => (
                <Field className="gap-2">
                  <Label htmlFor={field.name}>Título</Label>
                  <Input
                    id={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={field.state.meta.errors.length > 0}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className="text-sm text-destructive">
                      {field.state.meta.errors[0]}
                    </span>
                  )}
                </Field>
              )}
            </form.Field>

            <form.Field name="description">
              {(field) => (
                <Field className="gap-2">
                  <Label htmlFor={field.name}>Descrição</Label>
                  <Input
                    id={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </Field>
              )}
            </form.Field>

            <form.Field name="status">
              {(field) => (
                <Field className="gap-2">
                  <Label>Status</Label>
                  <Combobox
                    items={Object.values(statusComplete).map(
                      (status) => status.title
                    )}
                    value={statusComplete[field.state.value]?.title ?? ""}
                    onValueChange={(value) => {
                      if (!value) return

                      const statusKey = Object.keys(statusComplete).find(
                        (key) =>
                          statusComplete[key as (typeof status)[number]]
                            .title === value
                      )

                      if (statusKey)
                        field.handleChange(statusKey as (typeof status)[number])
                    }}
                  >
                    <ComboboxInput placeholder="Selecione um status" />
                    <ComboboxContent>
                      <ComboboxEmpty>Nenhum status disponível</ComboboxEmpty>
                      <ComboboxList>
                        {(item: string) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </Field>
              )}
            </form.Field>
          </FieldGroup>

          <DialogFooter className="gap-2">
            <DialogClose
              className="cursor-pointer"
              render={<Button variant="outline">Cancelar</Button>}
            />
            <Button
              className="cursor-pointer"
              type="submit"
              disabled={createTask.isPending}
            >
              {task ? (
                <>
                  {updateTask.isPending ? "Atualizando..." : "Atualizar tarefa"}
                </>
              ) : (
                <>{createTask.isPending ? "Criando..." : "Criar tarefa"}</>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
