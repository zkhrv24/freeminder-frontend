import { useMutation } from '@tanstack/vue-query'
import { createTask, deleteTask, updateTask } from '.'
import { TASK_KEYS } from './keys'

export function useCreateTask() {
  return useMutation({
    mutationKey: TASK_KEYS.actions.create(),
    mutationFn: createTask,
  })
}

export function useDeleteTask() {
  return useMutation({
    mutationKey: TASK_KEYS.actions.delete(),
    mutationFn: deleteTask,
  })
}

export function useUpdateTask() {
  return useMutation({
    mutationKey: TASK_KEYS.actions.update(),
    mutationFn: updateTask,
  })
}
