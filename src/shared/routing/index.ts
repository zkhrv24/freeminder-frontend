export const AUTH_ROUTES = {
  LOGIN: {
    path: 'login',
    name: 'login',
    meta: { requiresAuth: false },
  },
  REGISTER: {
    path: 'register',
    name: 'register',
    meta: { requiresAuth: false },
  },
} as const
