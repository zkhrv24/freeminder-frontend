import type { ITask } from "@/entities/task";
import { api } from "@/shared/api";

export async function getWaiting(): Promise<ITask[]> {
  const response = await api.get(`/tasks/waiting`)
  return response.data
}