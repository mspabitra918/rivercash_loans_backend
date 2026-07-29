import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Unsubscribe } from './models/unsubscribe.model';
import { UnsubscribeController } from './unsubscribe.controller';
import { UnsubscribeService } from './unsubscribe.service';

@Module({
  imports: [SequelizeModule.forFeature([Unsubscribe])],
  controllers: [UnsubscribeController],
  providers: [UnsubscribeService],
  exports: [UnsubscribeService, SequelizeModule],
})
export class UnsubscribeModule {}
