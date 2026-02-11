import { api } from '@/shared/api'
import type { ICreateTaskParams, ITask, IUpdateTaskParams } from '../model/types'

export async function createTask(params: ICreateTaskParams): Promise<ITask> {
  const response = await api.post(`/tasks/`, params)
  return response.data
}

export async function deleteTask(id: string): Promise<ITask> {
  const response = await api.delete(`/tasks/${id}`)
  return response.data
}

export async function updateTask(params: IUpdateTaskParams): Promise<ITask> {
  const { id, title, description, status } = params
  const response = await api.patch(`/tasks/${id}`, {
    title,
    description,
    status,
  })
  return response.data
}
