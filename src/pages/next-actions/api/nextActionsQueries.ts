import { useQuery } from "@tanstack/vue-query";
import { getNextActions } from ".";
import { NEXT_TASKS_QUERY_KEYS } from "./queryKeys";

export function useGetNextActions() {
  return useQuery({
    queryKey: NEXT_TASKS_QUERY_KEYS.lists.all(),
    queryFn: getNextActions,
  })
}