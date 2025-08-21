import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateHistoryDto } from './dto/create-history.dto';
import { UpdateHistoryDto } from './dto/update-history.dto';
import { errorHandle } from 'src/utils/error-response';
import { InjectModel } from '@nestjs/sequelize';
import { History } from './entities/history.entity';
import { Book } from 'src/books/entities/book.entity';
import { Customer } from 'src/customers/entities/customer.entity';
import { successHandle } from 'src/utils/success-response';

@Injectable()
export class HistoryService {
  constructor(
    @InjectModel(History) private readonly historyModel = History,
    @InjectModel(Book) private readonly bookModel = History,
    @InjectModel(Customer) private readonly customerModel = History,
  ) { };

  async create(createHistoryDto: CreateHistoryDto) {
    try {
      const { customer_id, book_id } = createHistoryDto;
      const existsCustomer = await this.customerModel.findByPk(customer_id);
      if (!existsCustomer) {
        throw new NotFoundException('Customer not found');
      }

      const existsBook = await this.bookModel.findByPk(book_id);
      if (!existsBook) {
        throw new NotFoundException('Book not found');
      }

      const newHistory = await this.historyModel.create({ ...createHistoryDto });
      return successHandle(newHistory);
    } catch (error) {
      errorHandle(error);
    }
  }

  async findAll() {
    try {
      const history = await this.historyModel.findAll({
        attributes: ['id', 'rent_amount'],
        include: [
          {
            model: Book,
            attributes: ['id', 'name', 'year']
          },
          {
            model: Customer,
            attributes: ['id', 'username', 'email']
          }
        ],
        order: [['id', 'ASC']]
      });

      return successHandle(history);
    } catch (error) {
      errorHandle(error);
    }
  }

  async findOne(id: number) {
    try {
      const history = await this.historyModel.findByPk(id, {
        attributes: ['id', 'rent_amount'],
        include: [
          {
            model: Book,
            attributes: ['id', 'name', 'year']
          },
          {
            model: Customer,
            attributes: ['id', 'username', 'email']
          }
        ],
      });
      if (!history) {
        throw new NotFoundException('History not found');
      }

      return successHandle(history);
    } catch (error) {
      errorHandle(error);
    }
  }

  async update(id: number, updateHistoryDto: UpdateHistoryDto) {
    try {
      const { customer_id, book_id } = updateHistoryDto;
      const existsCustomer = await this.customerModel.findByPk(customer_id);
      if (!existsCustomer) {
        throw new NotFoundException('Customer not found');
      }

      const existsBook = await this.bookModel.findByPk(book_id);
      if (!existsBook) {
        throw new NotFoundException('Book not found');
      }

      const updatedHistory = await this.historyModel.update(updateHistoryDto, { where: { id }, returning: true });
      if (updatedHistory[0] === 0) {
        throw new NotFoundException('History not found');
      }
      return successHandle(updatedHistory[1][0]);
    } catch (error) {
      errorHandle(error);
    }
  }

  async remove(id: number) {
    try {
      const deletedHistory = await this.historyModel.destroy({ where: { id } });
      if (!deletedHistory) {
        throw new NotFoundException('History not found');
      }
      return successHandle({});
    } catch (error) {
      errorHandle(error);
    }
  }
}
