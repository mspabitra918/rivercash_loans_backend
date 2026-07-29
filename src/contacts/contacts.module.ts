// src/contacts/contacts.module.ts
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ContactService } from './contacts.service';
import { ContactsController } from './contacts.controller';
import { Contacts } from './models/contacts.model';

@Module({
  imports: [
    SequelizeModule.forFeature([Contacts]), // 👈 MUST BE INCLUDED HERE
  ],
  controllers: [ContactsController],
  providers: [ContactService],
  exports: [ContactService],
})
export class ContactsModule {}
