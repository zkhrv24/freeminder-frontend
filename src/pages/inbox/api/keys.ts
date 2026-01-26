export const INBOX_QUERY_KEYS = {
  base: () => ['inbox'] as const,
  lists: {
    all: () => [...INBOX_QUERY_KEYS.base(), 'list'] as const,
    paginated: (page: number, pageSize: number) =>
      [...INBOX_QUERY_KEYS.lists.all(), 'paginated', page, pageSize] as const,
  },
  invalidate: {
    allInbox: () => ({ queryKey: INBOX_QUERY_KEYS.lists.all() }),
  },
}
