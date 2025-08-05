export interface User {
    id: number;
    username: string;
    role: 'ROLE_USER' | 'ROLE_ADMIN';
  }