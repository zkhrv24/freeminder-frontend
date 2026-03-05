export const NEXT_TASKS_QUERY_KEYS = {
  base: () => ['next'] as const,
  lists: {
    all: () => [...NEXT_TASKS_QUERY_KEYS.base(), 'list'] as const,
    paginated: (page: number, pageSize: number) =>
      [...NEXT_TASKS_QUERY_KEYS.lists.all(), 'paginated', page, pageSize] as const,
  },
  invalidate: {
    all: () => ({ queryKey: NEXT_TASKS_QUERY_KEYS.lists.all() }),
  },
}