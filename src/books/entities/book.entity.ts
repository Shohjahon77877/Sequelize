import { Column, Table, Model, DataType, ForeignKey, BelongsTo} from "sequelize-typescript";
import { Author } from "src/authors/entities/author.entity";

@Table({ tableName: 'books' })
export class Book extends Model {
    @Column({
        allowNull: false,
        type: DataType.STRING
    })
    declare name: string;

    @Column({
        allowNull: false,
        type: DataType.INTEGER
    })
    declare year: number;

    @ForeignKey(() => Author)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    author_id: number;

    @BelongsTo(() => Author)
    author: Author;
}
