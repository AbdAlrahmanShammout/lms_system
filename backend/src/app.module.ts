import { Module } from '@nestjs/common';
import { AuthModule } from '@/authentication/auth.module';
import { ConfigsModule } from '@/config/configs.module';
import { FeatureBundleModule } from '@/modules/feature-bundle.module';
import { ProviderModule } from '@/providers/provider.module';

import { AppController } from './app.controller';

@Module({
  imports: [ConfigsModule, ProviderModule, AuthModule, FeatureBundleModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
