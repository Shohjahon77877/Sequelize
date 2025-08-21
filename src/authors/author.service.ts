import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Author } from './entities/author.entity';
import { successHandle } from 'src/utils/success-response';
import { errorHandle } from 'src/utils/error-response'; 

@Injectable()
export class AuthorService {
  constructor(
    @InjectModel(Author) private readonly authorModel: typeof Author,
  ) { }

  async create(createAuthorDto: CreateAuthorDto) {
    try {
      const { phone_number } = createAuthorDto;
      const existsPhone = await this.authorModel.findOne({
        where: { phone_number },
      });
      if (existsPhone) {
        throw new ConflictException('Phone number already exists');
      }
      
      const newAuthor = await this.authorModel.create({ ...createAuthorDto });
      return successHandle(newAuthor, 201);
    } catch (error) {
      errorHandle(error);
    }
  }

  async findAll() {
    try {
      const authors = await this.authorModel.findAll({ include: { all: true }, order: [['id', 'ASC']] });
      return successHandle(authors);
    } catch (error) {
      errorHandle(error);
    }
  }

  async findOne(id: number) {
    try {
      const author = await this.authorModel.findByPk(id, { include: { all: true } });
      if (!author) {
        throw new NotFoundException('Author not found');
      }
      return successHandle(author);
    } catch (error) {
      errorHandle(error);
    }
  }

  async update(id: number, updateAuthorDto: UpdateAuthorDto) {
    try {
      const author = await this.authorModel.update(updateAuthorDto, {
        where: { id },
        returning: true,
      });
      if (author[0] === 0) {
        throw new NotFoundException('Author not found');
      }
      return successHandle(author[1][0]);
    } catch (error) {
      errorHandle(error);
    }
  }

  async remove(id: number) {
    try {
      const author = await this.authorModel.destroy({ where: { id } });
      if (author === 0) {
        throw new NotFoundException('Author not found');
      }
      return successHandle({});
    } catch (error) {
      errorHandle(error);
    }
  }
}
