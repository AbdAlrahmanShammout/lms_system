import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

import { AppConfigService } from '@/config/app/app-config.service';
import { EnvTypes } from '@/config/enviroment';
import { SwaggerProvider } from '@/providers/swagger/swagger.provider';
import { SWAGGER_API_ROOT } from '@/providers/swagger/consts';

import { AppModule } from './app.module';

function resolveCorsOptions(env: EnvTypes, clientUrl: string) {
  if ([EnvTypes.LOCAL, EnvTypes.DEVELOPMENT].includes(env)) {
    return {
      origin: true,
      credentials: true,
    };
  }

  const origins = clientUrl
    .split(',')
    .map((item: string) => item.trim())
    .filter((item: string) => item.length > 0);

  if (origins.length === 0) {
    return {
      origin: true,
      credentials: true,
    };
  }

  return {
    origin: origins.length === 1 ? origins[0] : origins,
    credentials: true,
  };
}

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const appConfigService = app.get(AppConfigService);
  const port = appConfigService.port ?? 3000;
  const serverUrl = appConfigService.url ?? `http://localhost:${port}`;

  app.enableCors(resolveCorsOptions(appConfigService.env, appConfigService.clientUrl));
  app.useStaticAssets(join(process.cwd(), 'uploads'), { prefix: '/uploads/' });

  SwaggerProvider.setupSwagger(app);

  await app.listen(port);
  console.log(`Server is running on ${serverUrl}`);

  if ([EnvTypes.LOCAL, EnvTypes.DEVELOPMENT].includes(appConfigService.env)) {
    console.log(`Swagger docs are available on ${serverUrl}/${SWAGGER_API_ROOT}`);
  }
}
bootstrap();
