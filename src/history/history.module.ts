import { Module } from '@nestjs/common';
import { HistoryService } from './history.service';
import { HistoryController } from './history.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { History } from './entities/history.entity';
import { Customer } from 'src/customers/entities/customer.entity';
import { Book } from 'src/books/entities/book.entity';

@Module({
  imports: [SequelizeModule.forFeature([History, Customer, Book])],
  controllers: [HistoryController],
  providers: [HistoryService],
})
export class HistoryModule { }
