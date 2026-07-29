import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { DoNotSell } from './models/do-not-sell.model';
import { DoNotSellController } from './do-not-sell.controller';
import { DoNotSellService } from './do-not-sell.service';

@Module({
  imports: [SequelizeModule.forFeature([DoNotSell])],
  controllers: [DoNotSellController],
  providers: [DoNotSellService],
  exports: [DoNotSellService, SequelizeModule],
})
export class DoNotSellModule {}
