import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateEndFormServiceInput,
  UpdateEndFormServiceInput,
} from '@/modules/end-form/defs/end-form-service.defs';
import { EndFormEntity } from '@/modules/end-form/entity/end-form.entity';
import { EndFormRepository } from '@/modules/end-form/repository/end-form.repository';

@Injectable()
export class EndFormService {
  constructor(private readonly endFormRepository: EndFormRepository) {}

  async createEndForm(input: CreateEndFormServiceInput): Promise<EndFormEntity> {
    return this.endFormRepository.create(input);
  }

  async findEndForms(): Promise<EndFormEntity[]> {
    return this.endFormRepository.findAll();
  }

  async findEndFormById(id: number): Promise<EndFormEntity> {
    const result = await this.endFormRepository.findById(id);
    if (!result) {
      throw new NotFoundException('EndForm not found');
    }
    return result;
  }

  async updateEndForm(input: UpdateEndFormServiceInput): Promise<EndFormEntity> {
    await this.findEndFormById(input.id);
    return this.endFormRepository.update(input);
  }

  async deleteEndForm(id: number): Promise<void> {
    await this.findEndFormById(id);
    await this.endFormRepository.delete(id);
  }
}
