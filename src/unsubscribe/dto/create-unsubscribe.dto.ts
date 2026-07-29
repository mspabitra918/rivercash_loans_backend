import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateUnsubscribeDto {
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(15)
  number!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(250)
  message!: string;
}
