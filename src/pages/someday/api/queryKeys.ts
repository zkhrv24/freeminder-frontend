export const SOMEDAY_QUERY_KEYS = {
  base: () => ['someday'] as const,
  lists: {
    all: () => [...SOMEDAY_QUERY_KEYS.base(), 'list'] as const,
    paginated: (page: number, pageSize: number) =>
      [...SOMEDAY_QUERY_KEYS.lists.all(), 'paginated', page, pageSize] as const,
  },
  invalidate: {
    all: () => ({ queryKey: SOMEDAY_QUERY_KEYS.lists.all() }),
  },
}