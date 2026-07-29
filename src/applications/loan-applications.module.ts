import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { LoanApplicationsController } from './loan-applications.controller';
import { LoanApplicationsService } from './loan-applications.service';
import { LoanApplication } from './loan-application.model';
import { RecaptchaService } from 'src/recaptcha/recaptcha.service';
import { MailService } from 'src/mail/mail.service';

@Module({
  imports: [SequelizeModule.forFeature([LoanApplication])],
  controllers: [LoanApplicationsController],
  providers: [LoanApplicationsService, RecaptchaService, MailService],
  exports: [LoanApplicationsService, RecaptchaService, MailService],
})
export class LoanApplicationsModule {}
