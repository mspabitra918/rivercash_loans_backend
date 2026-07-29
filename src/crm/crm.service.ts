import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { SendLeadDto } from './dto/send-lead.dto';

@Injectable()
export class CrmService {
  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {}

  async sendLead(data: SendLeadDto) {
    const webhook = this.config.get<string>('CRM_WEBHOOK_URL');

    if (!webhook) {
      throw new InternalServerErrorException(
        'CRM_WEBHOOK_URL is not configured',
      );
    }

    const response = await this.http.axiosRef.post(webhook, data);

    return response.data;
  }
}
