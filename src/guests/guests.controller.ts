import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, NotFoundException } from '@nestjs/common';
import { GuestsService } from './guests.service';
import { Guest } from './guest.entity';
import { CreateGuestDto } from './dto/create-guest.dto';
import { UpdateGuestDto } from './dto/update-guest.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('guests')
export class GuestsController {
  constructor(private readonly guestsService: GuestsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'manager', 'staff')
  create(@Body() createGuestDto: CreateGuestDto): Promise<Guest> {
    return this.guestsService.create(createGuestDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'manager', 'staff')
  findAll(): Promise<Guest[]> {
    return this.guestsService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'manager', 'staff')
  async findOne(@Param('id') id: string): Promise<Guest> {
    const guest = await this.guestsService.findOne(+id);
    if (!guest) throw new NotFoundException('Guest not found');
    return guest;
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'manager', 'staff')
  async update(@Param('id') id: string, @Body() updateGuestDto: UpdateGuestDto): Promise<Guest> {
    const guest = await this.guestsService.update(+id, updateGuestDto);
    if (!guest) throw new NotFoundException('Guest not found');
    return guest;
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'manager')
  remove(@Param('id') id: string): Promise<void> {
    return this.guestsService.remove(+id);
  }
}