import { Module } from '@nestjs/common';
import { CustomerPreferencesController } from './customer-preferences.controller';
import { CustomerPreferencesService } from './customer-preferences.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [CustomerPreferencesController],
  providers: [CustomerPreferencesService],
})
export class CustomerPreferencesModule {}
