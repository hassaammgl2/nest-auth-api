import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsStrongPassword,
} from "class-validator";

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsStrongPassword()
  @IsNotEmpty()
  password: string;
}
