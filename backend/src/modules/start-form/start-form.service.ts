import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateStartFormServiceInput,
  UpdateStartFormServiceInput,
} from '@/modules/start-form/defs/start-form-service.defs';
import { StartFormEntity } from '@/modules/start-form/entity/start-form.entity';
import { StartFormRepository } from '@/modules/start-form/repository/start-form.repository';

@Injectable()
export class StartFormService {
  constructor(private readonly startFormRepository: StartFormRepository) {}

  async createStartForm(input: CreateStartFormServiceInput): Promise<StartFormEntity> {
    return this.startFormRepository.create(input);
  }

  async findStartForms(): Promise<StartFormEntity[]> {
    return this.startFormRepository.findAll();
  }

  async findStartFormById(id: number): Promise<StartFormEntity> {
    const result = await this.startFormRepository.findById(id);
    if (!result) {
      throw new NotFoundException('StartForm not found');
    }
    return result;
  }

  async updateStartForm(input: UpdateStartFormServiceInput): Promise<StartFormEntity> {
    await this.findStartFormById(input.id);
    return this.startFormRepository.update(input);
  }

  async deleteStartForm(id: number): Promise<void> {
    await this.findStartFormById(id);
    await this.startFormRepository.delete(id);
  }
}
