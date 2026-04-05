export const WAITING_QUERY_KEYS = {
  base: () => ['waiting'] as const,
  lists: {
    all: () => [...WAITING_QUERY_KEYS.base(), 'list'] as const,
    paginated: (page: number, pageSize: number) =>
      [...WAITING_QUERY_KEYS.lists.all(), 'paginated', page, pageSize] as const,
  },
  invalidate: {
    all: () => ({ queryKey: WAITING_QUERY_KEYS.lists.all() }),
  },
}