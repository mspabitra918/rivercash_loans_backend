import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ContactService } from './contacts.service';
import { CreateContactsDto } from './dto/create-contacts.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@Controller('api/v1/contact')
export class ContactsController {
  constructor(private readonly messages: ContactService) {}

  @Post('create')
  async create(@Body() dto: CreateContactsDto) {
    const response = await this.messages.create(dto);
    return {
      ok: true,
      message: 'We received your inquiry.',
      data: response,
    };
  }
}
