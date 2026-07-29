import { Body, Controller, Post } from '@nestjs/common';
import { CrmService } from './crm.service';
import { SendLeadDto } from './dto/send-lead.dto';

@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Post('send')
  async send(@Body() dto: SendLeadDto) {
    return this.crmService.sendLead(dto);
  }
}
