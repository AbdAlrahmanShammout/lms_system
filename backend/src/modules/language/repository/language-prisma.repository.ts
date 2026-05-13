import { Injectable } from '@nestjs/common';

import {
  CreateLanguageRepoInput,
  UpdateLanguageRepoInput,
} from '@/modules/language/defs/language-repository.defs';
import { LanguageEntity } from '@/modules/language/entity/language.entity';
import { LanguageMapper } from '@/modules/language/mapper/language.mapper';
import { LanguageRepository } from '@/modules/language/repository/language.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class LanguagePrismaRepository implements LanguageRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateLanguageRepoInput): Promise<LanguageEntity> {
    const result = await this.prismaService.language.create({
      data: {
        name: input.name,
        description: input.description,
      },
    });
    return LanguageMapper.toEntity(result);
  }

  async findAll(): Promise<LanguageEntity[]> {
    const results = await this.prismaService.language.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => LanguageMapper.toEntity(result));
  }

  async findById(id: number): Promise<LanguageEntity | null> {
    const result = await this.prismaService.language.findUnique({
      where: { id },
    });
    return result ? LanguageMapper.toEntity(result) : null;
  }

  async update(input: UpdateLanguageRepoInput): Promise<LanguageEntity> {
    const result = await this.prismaService.language.update({
      where: { id: input.id },
      data: {
        name: input.name,
        description: input.description,
      },
    });
    return LanguageMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.language.delete({
      where: { id },
    });
  }
}
