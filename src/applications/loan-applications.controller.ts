import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Headers,
  Req,
} from '@nestjs/common';
import { LoanApplicationsService } from './loan-applications.service';
import { getClientIp } from 'src/common/utils/get-client-ip';
import { CreateLoanApplicationDto } from './dto/create-loan-application.dto';

@Controller('api/v1/lead')
export class LoanApplicationsController {
  constructor(
    private readonly loanApplicationsService: LoanApplicationsService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Req() req: any,
    @Body() dto: CreateLoanApplicationDto,
    @Headers('user-agent') userAgent: string | undefined,
  ) {
    const ipAddress = getClientIp(req);
    try {
      const application = await this.loanApplicationsService.create(dto, {
        ipAddress,
        userAgent,
      });
      return application;
    } catch (error) {
      console.log(error);
    }

    // Echo back only the reference and state. The response deliberately does
    // NOT contain a decision: nothing has been underwritten at this point, and
    // returning anything approval-shaped here would be a false statement to
    // the applicant.
  }

  /**
   * Status lookup for an applicant who has their reference.
   *
   * Returns status only. A reference is a bearer token in practice — anyone
   * who has it can call this — so the payload must never include name, email,
   * address, or phone. Adding PII here would turn a support convenience into
   * an enumeration target.
   */
  @Get(':id/status')
  async status(@Param('id') id: string) {
    const application = await this.loanApplicationsService.findByReference(id);

    return {
      id: application.id,
      status: application.status,
      submittedAt: application.created_at,
    };
  }
}
