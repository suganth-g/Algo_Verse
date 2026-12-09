export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    ME: '/auth/me',
  },
  PROBLEMS: {
    LIST: '/problems',
    DETAIL: (id: string) => `/problems/${id}`,
  },
  TOPICS: {
    LIST: '/topics',
    DETAIL: (id: string) => `/topics/${id}`,
  },
  ADMIN: {
    STATS: '/admin/stats',
    USERS: '/admin/users',
  },
} as const;
