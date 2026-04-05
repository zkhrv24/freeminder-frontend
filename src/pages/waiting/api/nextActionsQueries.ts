import { useQuery } from "@tanstack/vue-query";
import { getWaiting } from ".";
import { WAITING_QUERY_KEYS } from "./queryKeys";

export function useGetWaiting() {
  return useQuery({
    queryKey: WAITING_QUERY_KEYS.lists.all(),
    queryFn: getWaiting,
  })
}