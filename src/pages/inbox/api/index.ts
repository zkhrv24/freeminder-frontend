import type { ITask } from '@/entities/task'
import { api } from '@/shared/api'

export async function getInbox(): Promise<ITask[]> {
  const response = await api.get(`/tasks/inbox`)
  return response.data
}
