import { Language } from '@prisma/client';

import { LanguageEntity } from '@/modules/language/entity/language.entity';

export class LanguageMapper {
  static toEntity(schema: Language): LanguageEntity {
    return new LanguageEntity({
      id: schema.id,
      name: schema.name,
      description: schema.description,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
