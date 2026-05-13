import { Injectable, NotFoundException } from '@nestjs/common';

import { hashString } from '@/common/helpers/bcrypt.helper';
import {
  CreateUserServiceInput,
  UpdatePasswordServiceInput,
  UpdateUserServiceInput,
} from '@/modules/user/defs/user-service.defs';
import { UserEntity } from '@/modules/user/entity/user.entity';
import { UserRepository } from '@/modules/user/repository/user.repository';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(input: CreateUserServiceInput): Promise<UserEntity> {
    const passwordHash = await hashString(input.password);
    const user = await this.userRepository.create({
      url: input.url,
      name: input.name,
      email: input.email,
      role: input.role,
      passwordHash,
    });

    return user;
  }

  async findByEmailAndPassword(email: string, hashedPassword: string): Promise<UserEntity | null> {
    return this.userRepository.findOneUserByEmailAndHashPassword(email, hashedPassword);
  }

  async findUserById(id: number): Promise<UserEntity | null> {
    return this.userRepository.findUserById(id);
  }

  async findRequiredUserById(id: number): Promise<UserEntity> {
    const user = await this.userRepository.findUserById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findUsers(): Promise<UserEntity[]> {
    return this.userRepository.findAll();
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findByEmail(email);
  }

  async updateUser(input: UpdateUserServiceInput): Promise<UserEntity> {
    await this.findRequiredUserById(input.id);
    const passwordHash = input.password ? await hashString(input.password) : undefined;
    return this.userRepository.update({
      id: input.id,
      url: input.url,
      name: input.name,
      email: input.email,
      role: input.role,
      passwordHash,
    });
  }

  async updatePassword(input: UpdatePasswordServiceInput): Promise<UserEntity> {
    const passwordHash = await hashString(input.password);
    return this.userRepository.updatePassword({
      id: input.id,
      passwordHash,
    });
  }

  async deleteUser(id: number): Promise<void> {
    await this.findRequiredUserById(id);
    await this.userRepository.delete(id);
  }
}
