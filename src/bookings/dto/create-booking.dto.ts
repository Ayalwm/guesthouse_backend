import { IsNotEmpty, IsNumber, IsDateString, IsString, IsOptional } from 'class-validator';

export class CreateBookingDto {
  @IsNotEmpty()
  @IsNumber()
  roomId: number;

  @IsNotEmpty()
  @IsNumber()
  guestId: number;

  @IsNotEmpty()
  @IsDateString()
  checkInDate: Date;

  @IsNotEmpty()
  @IsDateString()
  checkOutDate: Date;

  @IsNotEmpty()
  @IsNumber()
  totalAmount: number;

  @IsOptional()
  @IsString()
  status?: string = 'pending';

  @IsOptional()
  @IsString()
  specialRequests?: string;
}