import { IsOptional, IsDateString, IsNumber, IsString } from 'class-validator';

export class UpdateBookingDto {
  @IsOptional()
  @IsDateString()
  checkInDate?: Date;

  @IsOptional()
  @IsDateString()
  checkOutDate?: Date;

  @IsOptional()
  @IsNumber()
  totalAmount?: number;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  specialRequests?: string;
}