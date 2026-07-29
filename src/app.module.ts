import * as pg from 'pg';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { LoanApplication } from './applications/loan-application.model';
import { User } from './user/models/user.model';
import { LoanApplicationsModule } from './applications/loan-applications.module';
import { CryptoModule } from './common/crypto/crypto.module';
import { UserModule } from './user/users.module';
import { AuthModule } from './auth/auth.module';
import { ContactsModule } from './contacts/contacts.module';
import { Contacts } from './contacts/models/contacts.model';
import { DoNotSellModule } from './do-not-sell/do-not-sell.module';
import { DoNotSell } from './do-not-sell/models/do-not-sell.model';
import { UnsubscribeModule } from './unsubscribe/unsubscribe.module';
import { Unsubscribe } from './unsubscribe/models/unsubscribe.model';
import { AdminModule } from './admin/admin.module';
import { RecaptchaService } from './recaptcha/recaptcha.service';
import { MailModule } from './mail/mail.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        // Managed Postgres (and the migrations in database/config.js) supply a
        // single DATABASE_URL. Prefer it when set, since on a host like Vercel
        // the discrete DB_* vars are absent and the defaults below would
        // silently dial 127.0.0.1.
        const url = config.get<string>('DATABASE_URL');

        return {
          dialect: 'postgres' as const,

          // Sequelize otherwise reaches the driver through a dynamic
          // `require("pg")`, which Vercel's dependency tracer cannot see — so
          // pg is left out of the deployed bundle and the connection fails at
          // runtime with "Please install pg package manually". Handing it over
          // explicitly keeps the reference static and traceable.
          dialectModule: pg,
          ...(url
            ? { uri: url }
            : {
                host: config.get<string>('DB_HOST', '127.0.0.1'),
                port: Number(config.get<string>('DB_PORT', '5432')),
                username: config.get<string>('DB_USERNAME', 'postgres'),
                password: config.get<string>('DB_PASSWORD') || undefined,
                database: config.get<string>('DB_NAME', 'rivercashloans'),
              }),
          // autoLoadModels is off, so every model a feature module pulls in
          // with forFeature must be registered on the connection here too.
          models: [LoanApplication, User, Contacts, DoNotSell, Unsubscribe],

          // Schema is owned by the migrations in `database/migrations`. Letting
          // Sequelize sync would let the running app silently diverge from the
          // migration history and mutate columns holding real applicant data.
          synchronize: false,
          autoLoadModels: false,

          logging:
            config.get('NODE_ENV') === 'production' ? false : console.log,

          // Each serverless invocation may land on a cold container, so keep
          // the pool small and let idle connections go rather than exhausting
          // the database's connection limit across many warm containers.
          pool: { max: 2, min: 0, idle: 10_000, acquire: 30_000 },

          dialectOptions:
            config.get<string>('DB_SSL') === 'true'
              ? { ssl: { require: true, rejectUnauthorized: false } }
              : {},
        };
      },
    }),

    LoanApplicationsModule,
    CryptoModule,
    UserModule,
    AuthModule,
    ContactsModule,
    DoNotSellModule,
    UnsubscribeModule,
    AdminModule,
    MailModule,
  ],
  providers: [RecaptchaService],
})
export class AppModule {}
