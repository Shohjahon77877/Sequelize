import { Column, Model, Table, DataType, HasMany } from 'sequelize-typescript';
import { Book } from 'src/books/entities/book.entity';

@Table({ tableName: 'authors' })
export class Author extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare full_name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare phone_number: string;

  @HasMany(() => Book, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  })
  books: Book[];
}
