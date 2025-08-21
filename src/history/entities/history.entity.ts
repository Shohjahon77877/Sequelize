import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Book } from "src/books/entities/book.entity";
import { Customer } from "src/customers/entities/customer.entity";

@Table({ tableName: 'history' })
export class History extends Model {
    @ForeignKey(() => Book)
    @Column({
        allowNull: false,
        type: DataType.INTEGER
    })
    book_id: number
    @BelongsTo(() => Book)
    book: Book

    @ForeignKey(() => Customer)
    @Column({
        allowNull: false,
        type: DataType.INTEGER
    })
    customer_id: number
    @BelongsTo(() => Customer)
    customer: Customer

    @Column({
        allowNull: false,
        type: DataType.INTEGER
    })
    declare rent_amount: number



    // @ForeignKey(() => Author)
    //     @Column({
    //         type: DataType.INTEGER,
    //         allowNull: false
    //     })
    //     author_id: number;

    //     @BelongsTo(() => Author)
    //     author: Author;
}
