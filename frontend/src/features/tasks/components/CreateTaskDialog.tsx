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

export function CreateTaskDialog({
  droppableStatus,
}: {
  droppableStatus: (typeof status)[number]
}) {
  const createTask = useCreateTask()

  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      status: droppableStatus,
    } satisfies Omit<Task, "id">,
    onSubmit: async ({ value }) => {
      await createTask.mutateAsync({
        title: value.title,
        description: value.description,
        status: value.status,
      })
    },
  })

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="cursor-pointer font-bold text-white">+</Button>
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
          <FieldGroup>
            <form.Field name="title">
              {(field) => (
                <Field>
                  <Label htmlFor={field.name}>Título</Label>
                  <Input
                    id={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </Field>
              )}
            </form.Field>
            <form.Field name="description">
              {(field) => (
                <Field>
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
                <Field>
                  <Label>Status</Label>
                  <Combobox
                    items={status}
                    value={field.state.value}
                    onValueChange={(value) => {
                      if (value) field.handleChange(value)
                    }}
                  >
                    <ComboboxInput placeholder="Selecione um status" />
                    <ComboboxContent>
                      <ComboboxEmpty>Nenhum status disponível</ComboboxEmpty>
                      <ComboboxList>
                        {(item: (typeof status)[number]) => (
                          <ComboboxItem key={item} value={item}>
                            {statusComplete[item].title}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </Field>
              )}
            </form.Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancelar</Button>} />
            <Button type="submit">
              {createTask.isPending ? "Criando..." : "Criar tarefa"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
