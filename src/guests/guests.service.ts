import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Guest } from './guest.entity';
import { CreateGuestDto } from './dto/create-guest.dto';
import { UpdateGuestDto } from './dto/update-guest.dto';

@Injectable()
export class GuestsService {
  constructor(
    @InjectRepository(Guest)
    private guestRepository: Repository<Guest>,
  ) {}

  async create(createGuestDto: CreateGuestDto): Promise<Guest> {
    const guest = this.guestRepository.create(createGuestDto);
    return this.guestRepository.save(guest);
  }

  async findAll(): Promise<Guest[]> {
    return this.guestRepository.find();
  }

  // Update the return types to include null
async findOne(id: number): Promise<Guest | null> {
  return this.guestRepository.findOne({ where: { id } });
}

async update(id: number, updateGuestDto: UpdateGuestDto): Promise<Guest | null> {
  await this.guestRepository.update(id, updateGuestDto);
  return this.guestRepository.findOne({ where: { id } });
}

  async remove(id: number): Promise<void> {
    await this.guestRepository.delete(id);
  }

  async search(query: string): Promise<Guest[]> {
    return this.guestRepository
      .createQueryBuilder('guest')
      .where('guest.firstName LIKE :query', { query: `%${query}%` })
      .orWhere('guest.lastName LIKE :query', { query: `%${query}%` })
      .orWhere('guest.email LIKE :query', { query: `%${query}%` })
      .orWhere('guest.phone LIKE :query', { query: `%${query}%` })
      .getMany();
  }
}