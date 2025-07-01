import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Room } from '../rooms/room.entity';
import { Guest } from '../guests/guest.entity';
import { User } from '../auth/user.entity';

@Entity()
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Room)
  @JoinColumn()
  room: Room;

  @ManyToOne(() => Guest)
  @JoinColumn()
  guest: Guest;

  @ManyToOne(() => User)
  @JoinColumn()
  bookedBy: User;

  @Column()
  checkInDate: Date;

  @Column()
  checkOutDate: Date;

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount: number;

  @Column({ default: 'pending' })
  status: string; // 'pending', 'confirmed', 'cancelled', 'checked-in', 'checked-out'

  @Column({ type: 'text', nullable: true })
  specialRequests: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}