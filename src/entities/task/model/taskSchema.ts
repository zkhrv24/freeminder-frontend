import z from 'zod'

export const taskSchema = z.object({
  title: z.string().min(1, 'Название задачи обязательно'),
  description: z.string().optional()
})

export type TaskFormValues = z.infer<typeof taskSchema>
