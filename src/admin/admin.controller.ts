import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';
import { ContactService } from '../contacts/contacts.service';
import { LoanApplicationsService } from 'src/applications/loan-applications.service';
import { UnsubscribeService } from 'src/unsubscribe/unsubscribe.service';
import { DoNotSellService } from 'src/do-not-sell/do-not-sell.service';

@Controller('api/v1/admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
  constructor(
    private readonly loanApplicationsService: LoanApplicationsService,
    private readonly contacts: ContactService,
    private readonly unsubscribe: UnsubscribeService,
    private readonly doNotSell: DoNotSellService,
  ) {}

  // Totals for the admin dashboard cards.
  @Get('stats')
  async stats() {
    const [applications, messages, unsubscribe, doNotSell] = await Promise.all([
      this.loanApplicationsService.countAll(),
      this.contacts.countAll(),
      this.doNotSell.countAll(),
      this.doNotSell.countAll(),
    ]);
    return { applications, messages, unsubscribe, doNotSell };
  }

  @Get('applications')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async getAllApplications(
    @Query('date') date?: string,
    @Query('q') q?: string,
    @Query('tzOffset') tzOffset?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const parsedTz = tzOffset !== undefined ? Number(tzOffset) : undefined;
    return this.loanApplicationsService.getAll({
      date,
      q,
      tzOffset: Number.isFinite(parsedTz) ? parsedTz : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get('applications/:id/admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async getByIdAdminAccess(@Param('id') id: string) {
    const loan = await this.loanApplicationsService.getByIdAdminAccess(id);
    if (!loan) throw new NotFoundException('Loan application not found');
    return { loan };
  }

  @Get('contacts')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async getAllContactMessage(
    @Query('date') date?: string,
    @Query('q') q?: string,
    @Query('tzOffset') tzOffset?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const parsedTz = tzOffset !== undefined ? Number(tzOffset) : undefined;
    const response = await this.contacts.getAllContactMessage({
      date,
      q,
      tzOffset: Number.isFinite(parsedTz) ? parsedTz : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
    return {
      ok: true,
      message: 'Retrieve your message.',
      data: response,
    };
  }

  @Get('unsubscribe')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async getAllUnsubscribeMessage(
    @Query('date') date?: string,
    @Query('q') q?: string,
    @Query('tzOffset') tzOffset?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const parsedTz = tzOffset !== undefined ? Number(tzOffset) : undefined;
    const response = await this.unsubscribe.getAllUnsubscribeMessage({
      date,
      q,
      tzOffset: Number.isFinite(parsedTz) ? parsedTz : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
    return {
      ok: true,
      message: 'Retrieve your message.',
      data: response,
    };
  }

  // Admin-only: RolesGuard alone permits everyone (it returns true when no
  // @Roles metadata is set), so the decorator below is what enforces the check.
  @Get('do-not-sell')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async getAllDoNotSellMessage(
    @Query('date') date?: string,
    @Query('q') q?: string,
    @Query('tzOffset') tzOffset?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const parsedTz = tzOffset !== undefined ? Number(tzOffset) : undefined;
    const response = await this.doNotSell.getAllDoNotSellMessage({
      date,
      q,
      tzOffset: Number.isFinite(parsedTz) ? parsedTz : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
    return {
      ok: true,
      message: 'Retrieve your message.',
      data: response,
    };
  }
}
