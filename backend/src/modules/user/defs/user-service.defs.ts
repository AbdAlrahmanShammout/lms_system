import { UserRole } from '@/modules/user/enum/general.enum';

export type CreateUserServiceInput = {
  url?: string;
  name: string;
  email: string;
  role: UserRole;
  password: string;
};

export type UpdateUserServiceInput = {
  id: number;
  url?: string;
  name?: string;
  email?: string;
  role?: UserRole;
  password?: string;
};

export type UpdatePasswordServiceInput = {
  id: number;
  password: string;
};
