import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'customers' })
export class Customer extends Model {
    @Column({
        allowNull: false,
        type: DataType.STRING,
        unique: true
    })
    declare username: string

    @Column({
        allowNull: false,
        type: DataType.STRING,
        unique: true
    })
    declare email: string;


}
