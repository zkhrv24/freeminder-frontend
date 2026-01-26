import { api } from '@/shared/api'
import type { ICreateTaskParams, ITask } from '../model'

export async function createTask(params: ICreateTaskParams): Promise<ITask> {
  const response = await api.post(`/tasks/`, params)
  return response.data
}
