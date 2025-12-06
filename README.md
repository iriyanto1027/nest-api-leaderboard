# NestJS API Leaderboard

Leaderboard system API with authentication using NestJS, MikroORM, and PostgreSQL.

## 🚀 Tech Stack

- **NestJS** - Progressive Node.js framework
- **MikroORM** - TypeScript ORM for PostgreSQL
- **PostgreSQL** - Database
- **Docker & Docker Compose** - Containerization
- **JWT** - Authentication
- **Swagger** - API Documentation

## 📋 Prerequisites

Make sure you have installed:

- Docker
- Docker Compose

## 🐳 Setup with Docker Compose (Recommended)

### 1. Clone Repository

```bash
git clone <repository-url>
cd nest-api-leaderboard
```

### 2. Run Docker Compose

```bash
docker-compose up --build
```

Docker Compose will:

- Build application with Ubuntu base image
- Setup PostgreSQL database
- Run migrations automatically
- Start application on port 3000

### 3. Access Swagger Documentation

Open your browser and navigate to:

```
http://localhost:3000/api
```

Swagger UI will display all available endpoints with complete documentation.

---

## 💻 Manual Setup (Without Docker)

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Setup Database

Make sure PostgreSQL is running, then create database:

```sql
CREATE DATABASE leaderboard;
```

### 3. Environment Variables

Copy `.env.example` to `.env` or set environment variables:

```bash
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=leaderboard
JWT_SECRET=defaultSecretKey
NODE_ENV=development
```

### 4. Run Migration

```bash
pnpm migration:up
```

### 5. Run Seeder (Optional)

```bash
pnpm seed
```

### 6. Start Development Server

```bash
pnpm start:dev
```

Application will be running at `http://localhost:3000`

---

## 👥 User Credentials (Seeder Data)

After seeder is executed (automatically in Docker or manually), use these credentials for testing:

### Admin User

- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Role**: `admin`

### Regular Users

1. **John Doe**
   - Email: `john@example.com`
   - Password: `user123`
   - Role: `user`

2. **Jane Smith**
   - Email: `jane@example.com`
   - Password: `user123`
   - Role: `user`

3. **Bob Johnson**
   - Email: `bob@example.com`
   - Password: `user123`
   - Role: `user`

---

## 📚 API Endpoints

### Authentication

- `POST /auth/login` - Login user dan dapatkan JWT token

### Leaderboard

- `GET /leaderboard` - Get top 10 leaderboard (sorted by score DESC)

### Score

- `POST /score` - Submit new score (requires authentication)

**Complete details available in Swagger**: `http://localhost:3000/api`

---

## 🧪 Testing API

### 1. Login to get token

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "user123"
  }'
```

Response:

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Submit Score

```bash
curl -X POST http://localhost:3000/score \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "userId": "USER_ID",
    "score": 1000
  }'
```

### 3. Get Leaderboard

```bash
curl http://localhost:3000/leaderboard
```

---

## 🛠️ Available Scripts

```bash
# Development
pnpm start:dev          # Start development server with watch mode
pnpm start:debug        # Start with debug mode

# Build & Production
pnpm build              # Build application
pnpm start:prod         # Start production server

# Database
pnpm migration:create   # Create new migration
pnpm migration:up       # Run migrations
pnpm migration:down     # Rollback migration
pnpm seed              # Run database seeder

# Schema (Development only)
pnpm schema:create     # Create database schema
pnpm schema:update     # Update database schema
pnpm schema:drop       # Drop database schema

# Testing
pnpm test              # Run unit tests
pnpm test:e2e          # Run e2e tests
pnpm test:cov          # Run tests with coverage

# Linting & Formatting
pnpm lint              # Run ESLint
pnpm format            # Format code with Prettier
```

---

## 🗄️ Database Schema

### Users Table

- `id` (UUID, Primary Key)
- `name` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `role` (String: 'admin' | 'user')
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

### Leaderboards Table

- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key to Users)
- `score` (Integer)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

**Relasi**: One User can have Many Leaderboard entries

---

## 🐛 Troubleshooting

### Port 3000 already in use

Change port in `docker-compose.yml`:

```yaml
ports:
  - '3001:3000' # Host:Container
```

### Database connection error

Make sure PostgreSQL is running and credentials in environment variables are correct.

### Migration error

Reset database:

```bash
docker-compose down -v  # Remove volumes
docker-compose up --build
```

---

## 📝 Notes

- Passwords are hashed using bcrypt (10 rounds)
- JWT tokens expire in 1 hour
- `password` field in User entity is hidden during serialization
- Leaderboard endpoint displays User relation (without password)

---

## 📄 License

UNLICENSED
