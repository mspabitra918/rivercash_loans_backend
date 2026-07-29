import { IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';

export class SendLeadDto {
  @IsNumber()
  loanAmount: number;

  @IsString()
  zipCode: string;

  @IsString()
  employmentStatus: string;

  @IsNumber()
  monthlyIncome: number;

  @IsString()
  creditScore: string;

  @IsString()
  accountType: string;

  @IsString()
  bankName: string;

  @IsString()
  timeAtBank: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  trustedFormToken?: string;

  @IsOptional()
  @IsString()
  jornayaToken?: string;
}
