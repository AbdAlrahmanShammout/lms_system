import { StartForm } from '@prisma/client';

import { StartFormEntity } from '@/modules/start-form/entity/start-form.entity';

export class StartFormMapper {
  static toEntity(schema: StartForm): StartFormEntity {
    return new StartFormEntity({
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
