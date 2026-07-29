import { InjectModel } from '@nestjs/sequelize';
import { Contacts } from './models/contacts.model';
import { CreateContactsDto } from './dto/create-contacts.dto';
import { InternalServerErrorException, Logger } from '@nestjs/common';
import { Op } from 'sequelize';
import { resolvePagination } from '../common/utils/pagination';

export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(@InjectModel(Contacts) private readonly model: typeof Contacts) {}

  async create(dto: CreateContactsDto) {
    try {
      const message = await this.model.create({
        full_name: dto.full_name,
        email: dto?.email,
        number: dto?.number,
        message: dto.message,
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

  async getAllContactMessage(filters?: {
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
          { message: { [Op.iLike]: like } },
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
