# MyGlory Backend API

Backend API for the MyGlory hair stylist booking platform.

## Features

- User authentication (JWT)
- Role-based access (Client/Stylist)
- User registration and login
- Profile management
- Secure password hashing
- MongoDB database integration

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcrypt, helmet, cors
- **Validation**: Built-in validation

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Setup:**
   - Copy `.env` file and update the values:
   ```bash
   MONGODB_URI=mongodb://localhost:27017/myglory
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   NODE_ENV=development
   ```

3. **Start MongoDB:**
   - If using local MongoDB, start the MongoDB service
   - Or use MongoDB Atlas for cloud database

4. **Start the server:**
   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | User login | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| PATCH | `/api/auth/profile` | Update user profile | Yes |
| PATCH | `/api/auth/change-password` | Change password | Yes |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |

## API Usage Examples

### Register a new user
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "role": "client",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Using JWT Token
```bash
GET /api/auth/profile
Authorization: Bearer YOUR_JWT_TOKEN
```

## Project Structure

```
myglory-backend/
├── src/
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, validation
│   ├── models/         # Database schemas
│   ├── routes/         # API endpoints
│   ├── services/       # External services
│   └── utils/          # Helper functions
├── .env               # Environment variables
├── package.json       # Dependencies
├── server.js          # Main server file
└── README.md          # This file
```

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (when implemented)

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/myglory |
| `JWT_SECRET` | JWT signing secret | (required) |
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment mode | development |

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS protection
- Helmet security headers
- Input validation and sanitization
- Rate limiting (ready to implement)

## Next Steps

1. **Database Models**: Add StylistProfile, Appointment, Review models
2. **API Routes**: Implement stylist, appointment, and review endpoints
3. **File Upload**: Add image upload for portfolios
4. **Payment Integration**: Stripe integration for bookings
5. **Email Service**: Appointment confirmations and notifications
6. **Testing**: Unit and integration tests
7. **Deployment**: Production deployment setup

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.