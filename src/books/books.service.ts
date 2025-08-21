import { ConflictException, HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Book } from './entities/book.entity';
import { errorHandle } from 'src/utils/error-response';
import { successHandle } from 'src/utils/success-response';
import { Author } from 'src/authors/entities/author.entity';

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(Book) private readonly bookModel: typeof Book,
    @InjectModel(Author) private readonly authorModel: typeof Author
  ) { }

  async create(createBookDto: CreateBookDto) {
    try {
      const { name } = createBookDto;
      const existsBook = await this.bookModel.findOne({ where: { name } });
      if (existsBook) {
        throw new ConflictException('Book already exists');
      }

      const { author_id } = createBookDto;
      const author = await this.authorModel.findByPk(author_id);
      if (!author) {
        throw new NotFoundException('Author not found');
      }

      const newBook = await this.bookModel.create({ ...createBookDto });
      return successHandle(newBook, 201);
    } catch (error) {
      errorHandle(error);
    }
  }

  async findAll() {
    try {
      const books = await this.bookModel.findAll({ include: { all: true }, order: [['id', 'ASC']]});
      return successHandle(books);
    } catch (error) {
      errorHandle(error);
    }
  }

  async findOne(id: number) {
    try {
      const book = await this.bookModel.findByPk(id, { include: { all: true } });
      if (!book) {
        throw new NotFoundException('Book not found');
      }
      return successHandle(book)
    } catch (error) {
      errorHandle(error);
    }
  }

  async update(id: number, updateBookDto: UpdateBookDto) {
    try {
      const updatedBook = await this.bookModel.update(updateBookDto, { where: { id }, returning: true });
      if (updatedBook[0] === 0) {
        throw new NotFoundException('Book not found');
      }

      const { author_id } = updateBookDto;
      const author = await this.authorModel.findByPk(author_id);
      if (!author) {
        throw new NotFoundException('Author not found');
      }

      return successHandle(updatedBook[1][0]);
    } catch (error) {
      errorHandle(error);
    }
  }

  async remove(id: number) {
    try {
      const removedBook = await this.bookModel.destroy({ where: { id } });
      if (!removedBook) {
        throw new NotFoundException('Book not found');
      }
      return successHandle({})
    } catch (error) {
      errorHandle(error)
    }
  }
}
