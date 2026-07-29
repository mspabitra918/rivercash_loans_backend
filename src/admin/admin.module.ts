import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { ContactsModule } from '../contacts/contacts.module';
import { LoanApplicationsModule } from 'src/applications/loan-applications.module';
import { DoNotSellModule } from 'src/do-not-sell/do-not-sell.module';
import { UnsubscribeModule } from 'src/unsubscribe/unsubscribe.module';

@Module({
  imports: [
    LoanApplicationsModule,
    ContactsModule,
    DoNotSellModule,
    UnsubscribeModule,
  ],
  controllers: [AdminController],
})
export class AdminModule {}
