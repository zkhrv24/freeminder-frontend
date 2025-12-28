import { api } from "@/shared/api";
import type { IUser } from "../types";

export async function getMe(): Promise<IUser> {
  const response = await api.get('/auth/me')
  return response.data
}