import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateHistoryDto {
    @IsNumber()
    @IsNotEmpty()
    book_id: number

    @IsNumber()
    @IsNotEmpty()
    customer_id: number

    @IsNumber()
    @IsNotEmpty()
    rent_amount: number
}
