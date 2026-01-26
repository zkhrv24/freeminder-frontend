export const TASK_KEYS = {
  base: () => ['tasks'] as const,
  actions: {
    create: () => [TASK_KEYS.base(), 'create'] as const,
  },
}
