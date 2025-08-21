import { IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';

export class CreateAuthorDto {
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsPhoneNumber('UZ')
  @IsNotEmpty()
  phone_number: string;
}
