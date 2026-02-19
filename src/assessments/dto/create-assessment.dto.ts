import { IsNotEmpty, IsInt, IsDateString, IsNumber } from 'class-validator';

export class CreateAssessmentDto {
  @IsInt()
  @IsNotEmpty()
  employeeId: number;

  @IsInt()
  @IsNotEmpty()
  topicId: number;

  @IsDateString()
  @IsNotEmpty()
  date: string;

  @IsNumber()
  @IsNotEmpty()
  point: number;
}
