import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  Min,
  IsEmail,
  IsEnum,
} from 'class-validator';

export class CreateEmployeeDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(10)
  @Max(99)
  age: number;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsEnum(['frontend', 'backend', 'designer'])
  @IsNotEmpty()
  role: string;
}
