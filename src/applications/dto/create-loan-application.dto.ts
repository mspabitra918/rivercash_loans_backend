import {
  IsString,
  IsNumber,
  IsBoolean,
  IsEmail,
  IsEnum,
  IsOptional,
  IsObject,
  Min,
} from 'class-validator';
import {
  AccountType,
  CreditScore,
  EmploymentStatus,
  TimeAtBank,
} from '../loan-application.model';

export class CreateLoanApplicationDto {
  @IsNumber()
  @Min(1)
  desiredLoanAmount: number;

  @IsString()
  zipCode: string;

  @IsString()
  state: string;

  @IsEnum(EmploymentStatus)
  employmentStatus: EmploymentStatus;

  @IsNumber()
  monthlyIncome: number;

  @IsEnum(CreditScore)
  creditScore: CreditScore;

  @IsEnum(AccountType)
  accountType: AccountType;

  @IsString()
  bankName: string;

  @IsEnum(TimeAtBank)
  timeAtBank: TimeAtBank;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsBoolean()
  consent: boolean;

  @IsString()
  consentText: string;

  @IsString()
  consentTimestamp: string;

  @IsString()
  trustedFormCertUrl: string;

  @IsOptional()
  @IsString()
  jornayaLeadId?: string | null;

  @IsOptional()
  @IsString()
  recaptchaToken?: string | null;

  @IsString()
  website: string;

  @IsString()
  pageUrl: string;

  @IsObject()
  utm: Record<string, any>;

  @IsString()
  referrer: string;

  @IsString()
  timezone: string;

  @IsString()
  language: string;
}
