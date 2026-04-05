export const SCHEDULED_QUERY_KEYS = {
  base: () => ['scheduled'] as const,
  lists: {
    all: () => [...SCHEDULED_QUERY_KEYS.base(), 'list'] as const,
    paginated: (page: number, pageSize: number) =>
      [...SCHEDULED_QUERY_KEYS.lists.all(), 'paginated', page, pageSize] as const,
  },
  invalidate: {
    all: () => ({ queryKey: SCHEDULED_QUERY_KEYS.lists.all() }),
  },
}