import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ServicesModule } from './services/services.module';
import { ContactMessagesModule } from './contact-messages/contact-messages.module';
import { SiteSettingsModule } from './site-settings/site-settings.module';

@Module({
  imports: [PrismaModule, ServicesModule, ContactMessagesModule, SiteSettingsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
