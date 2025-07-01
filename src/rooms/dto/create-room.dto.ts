import { IsNotEmpty, IsString, IsNumber, IsBoolean, IsArray } from 'class-validator';

export class CreateRoomDto {
  @IsNotEmpty()
  @IsString()
  roomNumber: string;

  @IsNotEmpty()
  @IsString()
  type: string;

  @IsNotEmpty()
  @IsNumber()
  pricePerNight: number;

  @IsNotEmpty()
  @IsNumber()
  capacity: number;

  @IsBoolean()
  isAvailable: boolean = true;

  @IsString()
  description: string;

  @IsArray()
  amenities: string[];
}