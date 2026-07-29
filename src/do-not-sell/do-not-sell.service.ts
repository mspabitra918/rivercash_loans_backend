import { InjectModel } from '@nestjs/sequelize';
import { CreateDoNotSellDto } from './dto/create-do-not-sell.dto';
import { InternalServerErrorException, Logger } from '@nestjs/common';
import { Op } from 'sequelize';
import { resolvePagination } from '../common/utils/pagination';
import { DoNotSell } from './models/do-not-sell.model';

export class DoNotSellService {
  private readonly logger = new Logger(DoNotSellService.name);

  constructor(
    @InjectModel(DoNotSell) private readonly model: typeof DoNotSell,
  ) {}

  async create(dto: CreateDoNotSellDto) {
    try {
      const message = await this.model.create({
        full_name: dto.full_name,
        email: dto?.email,
        number: dto?.number,
        request_type: dto.request_type,
      });
      return message;
    } catch (err) {
      console.log(err);

      throw new InternalServerErrorException(
        'Could not submit your inquiry. Please try again.',
        err as Error,
      );
    }
  }

  async getAllDoNotSellMessage(filters?: {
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

      // Search the columns `messages` actually has. An earlier version filtered
      // on first_name/last_name/phone — those exist on `users`, not here, so
      // every search failed at the SQL layer.
      if (filters?.q) {
        const like = `%${filters.q}%`;
        where[Op.or] = [
          { full_name: { [Op.iLike]: like } },
          { email: { [Op.iLike]: like } },
          { number: { [Op.iLike]: like } },
          { request_type: { [Op.iLike]: like } },
        ];
      }

      const { page, limit, offset } = resolvePagination(
        filters?.page,
        filters?.limit,
      );

      const { rows, count } = await this.model.findAndCountAll({
        where,
        order: [['created_at', 'DESC']],
        limit,
        offset,
      });

      return { messages: rows, total: count, page, limit };
    } catch (err) {
      this.logger.error('Error fetching messages', err as Error);
      throw new InternalServerErrorException('Could not fetch messages');
    }
  }

  async countAll(): Promise<number> {
    return this.model.count();
  }
}
