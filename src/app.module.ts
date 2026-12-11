import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TicketsService } from './tickets/tickets.service';
import { TicketsController } from './tickets/tickets.controller';
import { PrismaModule } from './prisma/prisma.module';
import { CustomersModule } from './customers/customers.module';
import { CustomerPreferencesModule } from './customer-preferences/customer-preferences.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [PrismaModule, CustomersModule, CustomerPreferencesModule, UsersModule],
  controllers: [AppController, TicketsController],
  providers: [AppService, TicketsService],
})
export class AppModule {}
