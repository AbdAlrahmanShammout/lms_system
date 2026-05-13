import { UserRole } from '@/modules/user/enum/general.enum';

export type CreateUserRepoInput = {
  url?: string;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
};

export type UpdateUserRepoInput = {
  id: number;
  url?: string;
  name?: string;
  email?: string;
  role?: UserRole;
  passwordHash?: string;
};

export type UpdatePasswordRepoInput = {
  id: number;
  passwordHash: string;
};
