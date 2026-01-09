# Probigen Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Install MongoDB
Download and install MongoDB from: https://www.mongodb.com/try/download/community

Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### 3. Configure Environment Variables
Edit the `.env` file with your settings:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/probigen
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### 4. Start MongoDB (if using local)
```bash
mongod
```

### 5. Start the Server
```bash
npm run dev     # Development with auto-reload
npm start       # Production
```

## API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /me` - Get current user (protected)
- `POST /logout` - Logout user (protected)

### Case Files Routes (`/api/cases`)
- `POST /` - Create new case file (protected)
- `GET /` - Get all educational cases (protected)
- `GET /:id` - Get single case by ID (protected)
- `GET /user/me` - Get current user's cases (protected)
- `DELETE /:id` - Delete case file (protected, owner only)

### Quiz Routes (`/api/quiz`)
- `POST /submit` - Submit quiz results (protected)
- `GET /results` - Get all quiz results for user (protected)
- `GET /results/:caseId` - Get quiz results for specific case (protected)
- `GET /stats` - Get quiz statistics (protected)

## Request Examples

### Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}
```

### Login User
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Case File
```bash
POST http://localhost:5000/api/cases
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "familyData": {
    "grandparents": {
      "maternal": "affected",
      "paternal": "unknown"
    },
    "parents": {
      "mother": "carrier",
      "father": "unknown"
    }
  },
  "conditions": [...],
  "risk": {...},
  "isEducational": true
}
```

## Testing the API

You can test the API using:
- **Postman**: https://www.postman.com/
- **Thunder Client**: VS Code extension
- **cURL**: Command line tool

## Security Features
- Password hashing with bcrypt
- JWT token authentication
- Protected routes middleware
- Input validation
- CORS configuration
- Rate limiting (recommended for production)
