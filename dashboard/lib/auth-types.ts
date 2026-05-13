export type UserRole = 'super_admin' | 'student';

export type AuthUser = {
  id: number;
  url: string | null;
  name: string;
  email: string;
  role: UserRole;
  lastLoginAt?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type LoginResponse = {
  user: AuthUser;
  accessToken: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type AuthSession = {
  user: AuthUser;
  accessToken: string;
};
