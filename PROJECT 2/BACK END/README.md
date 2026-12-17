# HRMS Backend

## Setup

1. Install Node.js and MongoDB.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
6. Run `npm run seed` to create the first admin account.
7. Run `npm run dev`.

The server runs on `http://localhost:3000`.

## API

All routes use the `/api` prefix.

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | `/health` | Public |
| POST | `/auth/register` | Public, creates employee |
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Logged in |
| GET, POST | `/employees` | Logged in / Admin or Manager |
| GET, PUT, DELETE | `/employees/:id` | Logged in / Admin or Manager for update; Admin for delete |
| GET | `/departments` | Logged in |
| POST, PUT, DELETE | `/departments` | Admin |
| GET | `/attendance` | Logged in |
| GET | `/attendance/today` | Logged in |
| POST | `/attendance/check-in` | Logged in |
| POST | `/attendance/check-out` | Logged in |
| POST | `/attendance` | Admin or Manager |
| GET, POST | `/leaves` | Logged in |
| PATCH | `/leaves/:id/review` | Admin or Manager |
| DELETE | `/leaves/:id` | Request owner, pending only |
| GET | `/dashboard` | Admin or Manager |

Send the token from login in the request header:

`Authorization: Bearer YOUR_TOKEN`

## Notes

- Public registration always creates an employee account. It cannot assign admin or manager roles.
- The first admin is created through the seed script using credentials in `.env`.
- Employee accounts are stored in the existing `User` model, so login and employee records use the same account.
- Attendance is recorded once per employee per date.
- Leave requests can only be reviewed once.
