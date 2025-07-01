// import { Injectable, Logger } from '@nestjs/common';
// import { Cron, CronExpression } from '@nestjs/schedule';
// import { BookingsService } from '../bookings/bookings.service';
// import { RoomsService } from '../rooms/rooms.service';

// @Injectable()
// export class ScheduledTasksService {
//   private readonly logger = new Logger(ScheduledTasksService.name);

//   constructor(
//     private readonly bookingsService: BookingsService,
//     private readonly roomsService: RoomsService,
//   ) {}

//   @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
//   async handleExpiredBookings() {
//     this.logger.log('Checking for expired bookings...');
    
//     try {
//       // Example implementation:
//       const expiredBookings = await this.bookingsService.findExpiredBookings();
      
//       for (const booking of expiredBookings) {
//         await this.bookingsService.cancelBooking(booking.id);
//         this.logger.log(`Cancelled expired booking ID: ${booking.id}`);
//       }
      
//       this.logger.log(`Processed ${expiredBookings.length} expired bookings`);
//     } catch (error) {
//       this.logger.error('Error handling expired bookings', error.stack);
//     }
//   }

//   @Cron(CronExpression.EVERY_DAY_AT_1AM)
//   async updateRoomAvailability() {
//     this.logger.log('Updating room availability...');
    
//     try {
//       // Example implementation:
//       const rooms = await this.roomsService.findAll();
      
//       for (const room of rooms) {
//         const isAvailable = await this.bookingsService.isRoomAvailable(room.id);
//         await this.roomsService.updateAvailability(room.id, isAvailable);
//       }
      
//       this.logger.log('Room availability updated successfully');
//     } catch (error) {
//       this.logger.error('Error updating room availability', error.stack);
//     }
//   }
// }