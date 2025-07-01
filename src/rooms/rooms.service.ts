import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './room.entity';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private roomRepository: Repository<Room>,
  ) {}

  async create(createRoomDto: CreateRoomDto): Promise<Room> {
    const room = this.roomRepository.create(createRoomDto);
    return this.roomRepository.save(room);
  }

  async findAll(): Promise<Room[]> {
    return this.roomRepository.find();
  }

 // Update the return types to include null
async findOne(id: number): Promise<Room | null> {
  return this.roomRepository.findOne({ where: { id } });
}

async update(id: number, updateRoomDto: UpdateRoomDto): Promise<Room | null> {
  await this.roomRepository.update(id, updateRoomDto);
  return this.roomRepository.findOne({ where: { id } });
}
  async remove(id: number): Promise<void> {
    await this.roomRepository.delete(id);
  }

  async findAvailableRooms(): Promise<Room[]> {
    return this.roomRepository.find({ where: { isAvailable: true } });
  }
}