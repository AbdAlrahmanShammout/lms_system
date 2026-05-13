import { EndForm } from '@prisma/client';

import { EndFormEntity } from '@/modules/end-form/entity/end-form.entity';

export class EndFormMapper {
  static toEntity(schema: EndForm): EndFormEntity {
    return new EndFormEntity({
      id: schema.id,
      examInstanceId: schema.examInstanceId,
      title: schema.title,
      subTitle: schema.subTitle,
      description: schema.description,
      showConfiguration: schema.showConfiguration,
      showCondition: schema.showCondition,
      image: schema.image,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
