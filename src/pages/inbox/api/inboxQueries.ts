import { useQuery } from "@tanstack/vue-query";
import { INBOX_QUERY_KEYS } from "./keys";
import { getInbox } from ".";

export function useGetInbox() {
  return useQuery({
    queryKey: INBOX_QUERY_KEYS.lists.all(),
    queryFn: getInbox
  })
}