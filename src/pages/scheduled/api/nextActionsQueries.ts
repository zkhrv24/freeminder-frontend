import { useQuery } from "@tanstack/vue-query";
import { getScheduled } from ".";
import { SCHEDULED_QUERY_KEYS } from "./queryKeys";

export function useGetScheduled() {
  return useQuery({
    queryKey: SCHEDULED_QUERY_KEYS.lists.all(),
    queryFn: getScheduled,
  })
}