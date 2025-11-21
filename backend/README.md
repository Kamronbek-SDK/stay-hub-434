# Express Backend Service

A production-ready Node.js Express backend service with MongoDB integration.

## Features

- ✅ Express.js server setup
- ✅ MongoDB connection with Mongoose
- ✅ CORS enabled
- ✅ Security headers with Helmet
- ✅ Error handling middleware
- ✅ Environment configuration
- ✅ Health check endpoint
- ✅ Graceful shutdown handling

## Project Structure

```
src/
├── web.js              # Main application file
├── middleware/         # Custom middleware
│   └── errorHandler.js # Error handling middleware
├── routes/             # Route definitions
├── controllers/        # Business logic
└── models/             # Database models
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment file:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration

### Running the Application

#### Development
```bash
npm run dev
```

#### Production
```bash
npm start
```

## API Endpoints

### Health Check
- **GET** `/health` - Returns server health status

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/express-backend` |
| `ALLOWED_ORIGINS` | CORS allowed origins | `http://localhost:3000` |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License