import type { ITask } from "@/entities/task";
import { api } from "@/shared/api";

export async function getNextActions(): Promise<ITask[]> {
  const response = await api.get(`/tasks/next`)
  return response.data
}