import { Body, Controller, Post } from '@nestjs/common';
import { UnsubscribeService } from './unsubscribe.service';
import { CreateUnsubscribeDto } from './dto/create-unsubscribe.dto';

@Controller('api/v1/unsubscribe')
export class UnsubscribeController {
  constructor(private readonly messages: UnsubscribeService) {}

  @Post('create')
  async create(@Body() dto: CreateUnsubscribeDto) {
    const response = await this.messages.create(dto);
    return {
      ok: true,
      message: 'We received your inquiry.',
      data: response,
    };
  }
}
