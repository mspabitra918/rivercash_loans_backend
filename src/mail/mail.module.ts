import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailService } from './mail.service';

@Module({
  imports: [
    ConfigModule,

    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => ({
        transport: {
          host: 'smtp.gmail.com',
          port: 587,
          secure: false,

          auth: {
            user: configService.get<string>('USER_MAIL'),
            pass: configService.get<string>('USER_PASSWORD'),
          },
        },

        defaults: {
          from: `"${configService.get<string>(
            'FROM_NAME',
            'RiverCash Loans',
          )}" <${configService.get<string>(
            'FROM_EMAIL',
            'pabitraghara3@gmail.com',
          )}>`,
        },
      }),
    }),
  ],

  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
