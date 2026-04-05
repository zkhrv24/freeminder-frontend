import type { ITask } from "@/entities/task";
import { api } from "@/shared/api";

export async function getSomeday(): Promise<ITask[]> {
  const response = await api.get(`/tasks/someday`)
  return response.data
}