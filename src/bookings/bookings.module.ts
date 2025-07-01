import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { Booking } from './booking.entity';
import { Room } from '../rooms/room.entity';
import { Guest } from '../guests/guest.entity';
import { RoomsModule } from '../rooms/rooms.module';
import { GuestsModule } from '../guests/guests.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Booking, Room, Guest]),
    RoomsModule,
    GuestsModule,
  ],
  providers: [BookingsService],
  controllers: [BookingsController],
  exports: [BookingsService],
})
export class BookingsModule {}