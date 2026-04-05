import type { ITask } from "@/entities/task";
import { api } from "@/shared/api";

export async function getScheduled(): Promise<ITask[]> {
  const response = await api.get(`/tasks/scheduled`)
  return response.data
}