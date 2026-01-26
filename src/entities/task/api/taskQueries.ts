import { useMutation } from '@tanstack/vue-query'
import { createTask } from '.'
import { TASK_KEYS } from './keys'

export function useCreateTask() {
  return useMutation({
    mutationKey: TASK_KEYS.actions.create(),
    mutationFn: createTask,
  })
}
