export const TASK_KEYS = {
  base: () => ['tasks'] as const,
  actions: {
    create: () => [TASK_KEYS.base(), 'create'] as const,
    delete: () => [TASK_KEYS.base(), 'delete'] as const,
    update: () => [TASK_KEYS.base, 'update'] as const,
  } as const,
}
