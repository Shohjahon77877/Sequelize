import { HttpException } from "@nestjs/common";

export const errorHandle = (error) => {
    const { message, statusCode } = error.response ?? {};
    throw new HttpException(message, statusCode);
}