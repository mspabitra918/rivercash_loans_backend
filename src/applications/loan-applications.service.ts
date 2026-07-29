import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { randomInt } from 'node:crypto';
import { CreateLoanApplicationDto } from './dto/create-loan-application.dto';
import {
  AccountType,
  CreditScore,
  EmploymentStatus,
  LoanApplication,
  TimeAtBank,
} from './loan-application.model';
import { resolvePagination } from '../common/utils/pagination';
import { Op, Sequelize } from 'sequelize';
// import { EncryptionService } from '../common/crypto/encryption.service';
// import { RecaptchaService } from 'src/recaptcha/recaptcha.service';
import { MailService } from '../mail/mail.service';
// import { CrmService } from 'src/crm/crm.service';
// import { CrmService } from 'src/crm/crm.service';
export interface RequestMeta {
  ipAddress: string;
  userAgent?: string;
}

/** Ambiguous glyphs (I, O, 0, 1) omitted so references survive being read aloud. */
const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export type SubmissionContext = {
  ipAddress?: string | null;
  userAgent?: string | null;
};

@Injectable()
export class LoanApplicationsService {
  constructor(
    @InjectModel(LoanApplication)
    private readonly loanApplicationRepository: typeof LoanApplication,
    // private readonly encryption: EncryptionService,
    // private readonly recaptchaService: RecaptchaService,
    private readonly mailService: MailService,
    // private readonly crmService: CrmService,
  ) {}

  /**
   * Generates a collision-resistant reference. Uses `randomInt` rather than
   * `Math.random` so references are not predictable from one another — a
   * guessable reference would let anyone enumerate applications by phone.
   */
  private generateReference(): string {
    let suffix = '';
    for (let i = 0; i < 8; i += 1) {
      suffix += REFERENCE_ALPHABET[randomInt(REFERENCE_ALPHABET.length)];
    }
    return `LL-${suffix}`;
  }

  async create(dto: CreateLoanApplicationDto, meta: RequestMeta) {
    const { ipAddress, userAgent } = meta;

    // Honeypot
    if (dto.website) {
      throw new BadRequestException('Spam detected');
    }

    // 2. TCPA consent
    if (!dto.consent) {
      throw new BadRequestException('TCPA consent is required');
    }
    try {
      // 3. Verify reCAPTCHA
      // if (!dto.recaptchaToken) {
      //   throw new BadRequestException('reCAPTCHA token is required');
      // }

      // const captchaResult = await this.recaptchaService.verify(
      //   dto.recaptchaToken,
      //   ipAddress,
      // );

      // if (!captchaResult.success) {
      //   throw new BadRequestException('reCAPTCHA verification failed');
      // }

      // TODO: Save in database
      const application = await this.loanApplicationRepository.create({
        // Loan
        desired_loan_amount: dto.desiredLoanAmount ?? 0,
        zip_zode: dto.zipCode ?? '',
        state: dto.state ?? '',

        // Employment
        employment_status: dto.employmentStatus as EmploymentStatus,
        monthly_income: String(dto.monthlyIncome ?? ''), // Ensure conversion to string
        credit_score: dto.creditScore as CreditScore,

        // Banking
        account_type: dto.accountType as AccountType,
        bank_name: dto.bankName ?? '',
        time_at_bank: dto.timeAtBank as TimeAtBank,

        // Personal
        first_name: dto.firstName ?? '',
        last_name: dto.lastName ?? '',
        email: dto.email ?? '',
        phone: dto.phone ?? '',

        // Consent
        consent: String(dto.consent ?? false),
        consent_text: dto.consentText ?? '',
        consent_timestamp: dto.consentTimestamp ?? '',

        // TrustedForm / Jornaya
        trusted_form_cert_url: dto.trustedFormCertUrl ?? '',
        jornaya_lead_id: dto.jornayaLeadId ?? '',

        // Security
        recaptcha_token: dto.recaptchaToken ?? '',
        website: dto.website ?? '',

        // Tracking
        page_url: dto.pageUrl ?? '',
        utm:
          typeof dto.utm === 'object'
            ? JSON.stringify(dto.utm)
            : (dto.utm ?? ''),
        referrer: dto.referrer ?? '',
        timezone: dto.timezone ?? '',
        language: dto.language ?? '',

        // IP & Agent
        consent_ip: ipAddress ?? '',
        consent_user_agent: userAgent ?? '',
      });

      // 5. Send confirmation email
      try {
        await this.mailService.sendApplicationConfirmation(
          application.email ?? '',
          application.first_name ?? '',
          application.last_name ?? '',
          application.id,
          Number(dto.desiredLoanAmount ?? 0),
        );
      } catch (error) {
        console.log(error);
        console.error(
          'Failed to send application confirmation email:',
          error instanceof Error ? error.message : error,
        );
      }

      // TODO: Send to CRM
      // await this.crmService.sendLead({
      //   ...lead.toJSON(),
      // });

      return {
        lead: application,
        success: true,
        message: 'Lead submitted successfully',
      };
    } catch (error) {
      console.error(error);
      console.log(error);
      console.warn(error);
    }
  }

  async findByReference(id: string): Promise<LoanApplication> {
    const found = await this.loanApplicationRepository.findOne({
      where: { id: id },
    });

    if (!found) throw new NotFoundException('Application not found');

    return found;
  }

  async countAll(): Promise<number> {
    return this.loanApplicationRepository.count();
  }

  async getByIdAdminAccess(id: string) {
    try {
      const application = await this.loanApplicationRepository.findOne({
        where: { id: id },
      });

      if (!application) {
        throw new NotFoundException('Loan application not found');
      }

      return {
        ...application.toJSON(),
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      console.error('Error fetching loan application by ID:', error);
      throw new InternalServerErrorException(
        'Could not fetch loan application',
      );
    }
  }

  async getAll(filters?: {
    date?: string;
    q?: string;
    tzOffset?: number;
    page?: number;
    limit?: number;
  }) {
    try {
      const where: any = {};

      if (filters?.date) {
        // tzOffset is minutes returned by JS Date.getTimezoneOffset() on the
        // client (UTC - local, e.g. 420 for PDT). Shift the UTC boundaries so
        // the range covers the user's local calendar day.
        const offsetMs = (filters.tzOffset ?? 0) * 60 * 1000;
        const start = new Date(
          new Date(`${filters.date}T00:00:00.000Z`).getTime() + offsetMs,
        );
        const end = new Date(
          new Date(`${filters.date}T23:59:59.999Z`).getTime() + offsetMs,
        );
        if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
          where.created_at = { [Op.between]: [start, end] };
        }
      }

      const search = filters?.q?.trim() ?? '';

      if (search) {
        const like = `%${search}%`;

        where[Op.or] = [
          Sequelize.where(
            Sequelize.fn(
              'concat',
              Sequelize.col('first_name'),
              ' ',
              Sequelize.col('last_name'),
            ),
            {
              [Op.iLike]: like,
            },
          ),
          { first_name: { [Op.iLike]: like } },
          { last_name: { [Op.iLike]: like } },
          { email: { [Op.iLike]: like } },
          // Cast UUID to TEXT so PostgreSQL can run ILIKE on it:
          Sequelize.where(
            Sequelize.cast(Sequelize.col('LoanApplication.id'), 'TEXT'),
            { [Op.iLike]: like },
          ),
        ];

        const normalizedPhone = search.replace(/\D/g, '');

        if (normalizedPhone.length >= 7) {
          where[Op.or].push(
            Sequelize.where(
              Sequelize.fn(
                'regexp_replace',
                Sequelize.col('phone'),
                '\\D',
                '',
                'g',
              ),
              {
                [Op.like]: `%${normalizedPhone}%`,
              },
            ),
          );
        }
      }

      const { page, limit, offset } = resolvePagination(
        filters?.page,
        filters?.limit,
      );

      const { rows, count } =
        await this.loanApplicationRepository.findAndCountAll({
          where,
          order: [['created_at', 'DESC']],
          limit,
          offset,
        });

      return { applications: rows, total: count, page, limit };
    } catch (error) {
      // Previously this swallowed the error and returned undefined, so the
      // controller answered 200 with an empty body on a failed query.
      console.error('Error fetching all loan applications:', error);
      throw new InternalServerErrorException(
        'Could not fetch loan applications',
      );
    }
  }
}
