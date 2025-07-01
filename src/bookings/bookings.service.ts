import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan, Not, In, MoreThan, Between } from 'typeorm';
import { Booking } from './booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Room } from '../rooms/room.entity';
import { Guest } from '../guests/guest.entity';
import { User } from '../auth/user.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingRepository: Repository<Booking>,
    @InjectRepository(Room)
    private roomRepository: Repository<Room>,
    @InjectRepository(Guest)
    private guestRepository: Repository<Guest>,
  ) {}

  async create(createBookingDto: CreateBookingDto, userId: number): Promise<Booking> {
    const { roomId, guestId, ...bookingData } = createBookingDto;
    
    const room = await this.roomRepository.findOne({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Room not found');

    const guest = await this.guestRepository.findOne({ where: { id: guestId } });
    if (!guest) throw new NotFoundException('Guest not found');

    const user = new User();
    user.id = userId;

    const booking = this.bookingRepository.create({
      ...bookingData,
      room,
      guest,
      bookedBy: user,
    });

    return this.bookingRepository.save(booking);
  }

  async findAll(): Promise<Booking[]> {
    return this.bookingRepository.find({ relations: ['room', 'guest', 'bookedBy'] });
  }

  async findOne(id: number): Promise<Booking> {
    const booking = await this.bookingRepository.findOne({ 
      where: { id },
      relations: ['room', 'guest', 'bookedBy'],
    });
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async update(id: number, updateBookingDto: UpdateBookingDto): Promise<Booking> {
    await this.bookingRepository.update(id, updateBookingDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.bookingRepository.delete(id);
  }

  async getBookingsByDateRange(startDate: Date, endDate: Date): Promise<Booking[]> {
    return this.bookingRepository.find({
      where: {
        checkInDate: Between(startDate, endDate),
      },
      relations: ['room', 'guest'],
    });
  }

  async changeBookingStatus(id: number, status: string): Promise<Booking> {
    await this.bookingRepository.update(id, { status });
    const updated = await this.findOne(id);
    if (!updated) throw new NotFoundException('Booking not found after update');
    return updated;
  }

  async findExpiredBookings(): Promise<Booking[]> {
    const currentDate = new Date();
    return this.bookingRepository.find({
      where: {
        checkOutDate: LessThan(currentDate),
        status: Not('checked-out'),
      },
      relations: ['room', 'guest'],
    });
  }

  async cancelBooking(id: number): Promise<void> {
    await this.bookingRepository.update(id, { 
      status: 'cancelled'
    });
  }

  async isRoomAvailable(roomId: number): Promise<boolean> {
    const currentDate = new Date();
    const activeBooking = await this.bookingRepository.findOne({
      where: {
        room: { id: roomId },
        checkInDate: LessThan(currentDate),
        checkOutDate: MoreThan(currentDate),
        status: Not(In(['cancelled', 'checked-out'])),
      },
    });
    return !activeBooking;
  }
}