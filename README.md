# Guesthouse Management API

A REST API for running a small guesthouse: rooms, guests and bookings, with user accounts and role-based access. Built with **NestJS**, **TypeORM** and **PostgreSQL**.

## Features

- **Auth:** register and log in, JWT access tokens (Passport local + JWT strategies), passwords hashed with bcrypt
- **Roles:** a `@Roles()` decorator and guard restrict admin-only actions
- **Rooms:** create, list, view, update and delete rooms
- **Guests:** full CRUD for guest records
- **Bookings:** create and manage bookings, look them up by date, and update booking status
- Request validation with `class-validator` DTOs, config validation with Joi, Swagger docs, scheduled jobs with `@nestjs/schedule`

## Endpoints

| Resource | Routes |
| --- | --- |
| Auth | `POST /auth/register`, `POST /auth/login` |
| Rooms | `POST /rooms`, `GET /rooms`, `GET /rooms/:id`, `PUT /rooms/:id`, `DELETE /rooms/:id` |
| Guests | `POST /guests`, `GET /guests`, `GET /guests/:id`, `PUT /guests/:id`, `DELETE /guests/:id` |
| Bookings | `POST /bookings`, `GET /bookings`, `GET /bookings/by-date`, `GET /bookings/:id`, `PUT /bookings/:id`, `PUT /bookings/:id/status`, `DELETE /bookings/:id` |

## Getting started

Requirements: Node.js 18+ and a PostgreSQL database.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```ini
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=your-password
   DB_NAME=guesthouse
   JWT_SECRET=change-me
   JWT_EXPIRES_IN=1d
   ```

3. Start the server (runs on http://localhost:3000, Swagger docs at http://localhost:3000/api):

   ```bash
   npm run start:dev
   ```

## Tests

```bash
npm run test       # unit tests
npm run test:e2e   # end-to-end tests
```

## Project structure

```
src/
  auth/       registration, login, JWT + local strategies, roles guard
  rooms/      room entity, DTOs, controller, service
  guests/     guest entity, DTOs, controller, service
  bookings/   booking entity, DTOs, controller, service
  database/   TypeORM + PostgreSQL connection
```
