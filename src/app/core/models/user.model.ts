export type UserRole = 'admin' | 'customer';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
}

export interface Credentials {
  email: string;
  password: string;
}
