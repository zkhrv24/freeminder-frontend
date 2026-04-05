import z from 'zod'
import { taskStatusValues, type Status } from './types'

export const taskSchema = z.object({
  title: z.string().min(1, 'Название задачи обязательно'),
  description: z.string().optional(),
  status: z.enum(taskStatusValues as [Status, ...Status[]])
})

export type TaskFormValues = z.infer<typeof taskSchema>
