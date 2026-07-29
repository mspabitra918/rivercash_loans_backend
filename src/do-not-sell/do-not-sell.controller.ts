import { Body, Controller, Post } from '@nestjs/common';
import { CreateDoNotSellDto } from './dto/create-do-not-sell.dto';
import { DoNotSellService } from './do-not-sell.service';

@Controller('api/v1/do-not-sell')
export class DoNotSellController {
  constructor(private readonly messages: DoNotSellService) {}

  @Post('create')
  async create(@Body() dto: CreateDoNotSellDto) {
    const response = await this.messages.create(dto);
    return {
      ok: true,
      message: 'We received your inquiry.',
      data: response,
    };
  }

  // Admin-only: RolesGuard alone permits everyone (it returns true when no
  // @Roles metadata is set), so the decorator below is what enforces the check.
}
