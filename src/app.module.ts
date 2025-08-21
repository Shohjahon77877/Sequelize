import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { BooksModule } from './books/books.module';
import { AuthorModule } from './authors/author.module';
import { Book } from './books/entities/book.entity';
import { Author } from './authors/entities/author.entity';
import { CustomersModule } from './customers/customers.module';
import { HistoryModule } from './history/history.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: String(process.env.DB_HOST),
      port: Number(process.env.DB_PORT),
      username: String(process.env.DB_USER),
      password: String(process.env.DB_PASS),
      database: String(process.env.DB_NAME),
      synchronize: true,
      autoLoadModels: true,
      models: [
        Author,
        Book
      ]
    }),
    AuthorModule,
    BooksModule,
    CustomersModule,
    HistoryModule
  ],

})
export class AppModule { }
