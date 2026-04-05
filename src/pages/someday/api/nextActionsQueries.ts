import { useQuery } from "@tanstack/vue-query";
import { getSomeday } from ".";
import { SOMEDAY_QUERY_KEYS } from "./queryKeys";

export function useGetSomeday() {
  return useQuery({
    queryKey: SOMEDAY_QUERY_KEYS.lists.all(),
    queryFn: getSomeday,
  })
}