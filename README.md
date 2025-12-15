# Hotel Management System

A full-stack hotel management application built with Node.js, Express, and React.

## 🏗️ Project Structure

```
.
├── backend/          # Express.js API server
│   ├── config/       # Database configuration
│   ├── controllers/  # Route controllers
│   ├── models/       # Database models
│   ├── routes/       # API routes
│   ├── middleware/   # Custom middleware
│   └── services/     # Business logic
└── frontend/         # React + Vite application
    └── src/
        ├── components/ # React components
        ├── pages/      # Page components
        ├── context/    # Context API
        └── services/   # API services
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL database

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=hoteluser
DB_PASS=your_password
DB_NAME=hotel_db
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

5. Start the backend server:
```bash
npm start
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

## 📚 Features

- User authentication and authorization
- Room management
- Booking system
- Admin dashboard
- User profile management
- Real-time notifications

## 🔐 Environment Variables

### Backend (.env)
- `PORT` - Server port
- `DB_HOST` - Database host
- `DB_USER` - Database user
- `DB_PASS` - Database password
- `DB_NAME` - Database name
- `JWT_SECRET` - JWT signing secret
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

## 📝 License

This project is licensed under the MIT License.

## 👥 Author

Rohit Kumawat
