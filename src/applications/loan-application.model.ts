import {
  Table,
  Column,
  Model,
  DataType,
  Index,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { Optional } from 'sequelize';

// 1. Enums
export enum EmploymentStatus {
  EMPLOYED = 'Employed',
  SELF_EMPLOYED = 'Self-Employed',
  BENEFITS = 'Benefits',
  OTHER = 'Other',
}

export enum CreditScore {
  EXCELLENT = 'Excellent',
  GOOD = 'Good',
  FAIR = 'Fair',
  POOR = 'Poor',
}

export enum AccountType {
  CHECKING = 'Checking',
  SAVINGS = 'Savings',
}

export enum TimeAtBank {
  LESS_THAN_1_MONTH = 'Less than 1 month',
  ONE_TO_THREE_MONTHS = '1 - 3 months',
  THREE_TO_SIX_MONTHS = '3 - 6 months',
  SIX_TO_TWELVE_MONTHS = '6 - 12 months',
  ONE_PLUS_YEARS = '1+ years',
  THREE_PLUS_YEARS = '3+ years',
}

export enum ApplicationStatus {
  IN_REVIEW = 'in_review',
  APPROVED = 'approved',
  DECLINED = 'declined',
  WITHDRAWN = 'withdrawn',
}

// 2. Attributes interface matching the database table
export interface LoanApplicationAttributes {
  id: string;
  desired_loan_amount: number;
  zip_zode: string;
  state: string;
  employment_status: EmploymentStatus;
  monthly_income: string;
  credit_score: CreditScore;
  account_type: AccountType;
  bank_name: string;
  time_at_bank: TimeAtBank;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  consent: string;
  consent_text: string;
  consent_timestamp: string;
  trusted_form_cert_url: string;
  jornaya_lead_id: string;
  recaptcha_token: string;
  website: string;
  page_url: string;
  utm: string;
  referrer: string;
  timezone: string;
  language: string;
  status: ApplicationStatus;
  consent_ip?: string;
  consent_user_agent?: string;
  created_at?: Date;
  updated_at?: Date;
}

// 3. Optional fields during creation (id, status, timestamps)
export interface LoanApplicationCreationAttributes extends Optional<
  LoanApplicationAttributes,
  'id' | 'status' | 'created_at' | 'updated_at'
> {}

// 4. Pass creation attributes as the second generic parameter
@Table({
  tableName: 'applications',
  timestamps: true,
  underscored: true,
})
export class LoanApplication extends Model<
  LoanApplicationAttributes,
  LoanApplicationCreationAttributes
> {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
  })
  declare id: string;

  // Loan
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare desired_loan_amount: number;

  @Column({ type: DataType.STRING(10), allowNull: false })
  declare zip_zode: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  declare state: string;

  // Employment
  @Column({
    type: DataType.ENUM(...Object.values(EmploymentStatus)),
    allowNull: false,
  })
  declare employment_status: EmploymentStatus;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare monthly_income: string;

  @Column({
    type: DataType.ENUM(...Object.values(CreditScore)),
    allowNull: false,
  })
  declare credit_score: CreditScore;

  // Banking
  @Column({
    type: DataType.ENUM(...Object.values(AccountType)),
    allowNull: false,
  })
  declare account_type: AccountType;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare bank_name: string;

  @Column({
    type: DataType.ENUM(...Object.values(TimeAtBank)),
    allowNull: false,
  })
  declare time_at_bank: TimeAtBank;

  // Personal
  @Index
  @Column({ type: DataType.STRING(255), allowNull: false })
  declare first_name: string;

  @Index
  @Column({ type: DataType.STRING(255), allowNull: false })
  declare last_name: string;

  @Index
  @Column({ type: DataType.STRING(255), allowNull: false })
  declare email: string;

  @Index
  @Column({ type: DataType.STRING(255), allowNull: false })
  declare phone: string;

  // Consent
  @Column({ type: DataType.STRING(255), allowNull: false })
  declare consent: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare consent_text: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare consent_timestamp: string;

  // TrustedForm / Jornaya
  @Column({ type: DataType.STRING(255), allowNull: false })
  declare trusted_form_cert_url: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare jornaya_lead_id: string;

  // Security
  @Column({ type: DataType.STRING(255), allowNull: false })
  declare recaptcha_token: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare website: string;

  // Tracking
  @Column({ type: DataType.STRING(255), allowNull: false })
  declare page_url: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare utm: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare referrer: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare timezone: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare language: string;

  // Underwriting State
  @Index
  @Column({
    type: DataType.ENUM(...Object.values(ApplicationStatus)),
    allowNull: false,
    defaultValue: ApplicationStatus.IN_REVIEW,
  })
  declare status: ApplicationStatus;

  @Column({ type: DataType.INET, allowNull: true })
  declare consent_ip: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare consent_user_agent: string;

  @Index
  @CreatedAt
  @Column({ type: DataType.DATE, field: 'created_at' })
  declare created_at: Date;

  @UpdatedAt
  @Column({ type: DataType.DATE, field: 'updated_at' })
  declare updated_at: Date;
}
