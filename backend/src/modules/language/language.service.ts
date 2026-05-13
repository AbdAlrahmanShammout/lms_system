import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateLanguageServiceInput,
  UpdateLanguageServiceInput,
} from '@/modules/language/defs/language-service.defs';
import { LanguageEntity } from '@/modules/language/entity/language.entity';
import { LanguageRepository } from '@/modules/language/repository/language.repository';

@Injectable()
export class LanguageService {
  constructor(private readonly languageRepository: LanguageRepository) {}

  async createLanguage(input: CreateLanguageServiceInput): Promise<LanguageEntity> {
    return this.languageRepository.create(input);
  }

  async findLanguages(): Promise<LanguageEntity[]> {
    return this.languageRepository.findAll();
  }

  async findLanguageById(id: number): Promise<LanguageEntity> {
    const result = await this.languageRepository.findById(id);
    if (!result) {
      throw new NotFoundException('Language not found');
    }
    return result;
  }

  async updateLanguage(input: UpdateLanguageServiceInput): Promise<LanguageEntity> {
    await this.findLanguageById(input.id);
    return this.languageRepository.update(input);
  }

  async deleteLanguage(id: number): Promise<void> {
    await this.findLanguageById(id);
    await this.languageRepository.delete(id);
  }
}
