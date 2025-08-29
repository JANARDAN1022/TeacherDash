# TeacherDash - Full Stack Teacher Dashboard

A modern desktop application built with Electron + React frontend and Node.js + Express backend for managing student records and analytics.

## Features

- 🔐 **Secure Authentication** - JWT-based login system
- 👥 **Student Management** - Add, edit, delete, and view students
- 📊 **Analytics Dashboard** - Performance metrics and statistics
- 🔍 **Search & Filter** - Find students by name, email, or subject
- 💻 **Desktop App** - Native desktop experience with Electron
- 📱 **Responsive Design** - Modern UI that works on all screen sizes

## Tech Stack

### Backend

- **Node.js** + **Express.js** - Server framework
- **SQLite** - Lightweight database
- **JWT** - Authentication tokens
- **Express Validator** - Input validation

### Frontend

- **React 18** - UI framework with hooks
- **Electron** - Desktop application wrapper
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing

## Project Structure

```
teacherdash/
├── src/                    # Frontend React components
│   ├── components/         # React components
│   ├── context/           # Authentication context
│   ├── hooks/             # Custom hooks
│   └── styles.css         # Global styles
├── main.js                # Electron main process
├── package.json           # Frontend dependencies
└── README.md              # This file

teacherdash-backend/       # Backend server
├── src/                   # Server source code
│   ├── routes/            # API endpoints
│   ├── middleware/        # Authentication middleware
│   ├── validators/        # Input validation
│   └── config.js          # Configuration
├── data/                  # SQLite database
├── scripts/               # Database initialization
└── package.json           # Backend dependencies
```

## Quick Start

### Prerequisites

- Node.js 16+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**

   ```bash
   cd teacherdash-backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Initialize database:**

   ```bash
   npm run db:init
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:3001`

**Default Credentials:**

- Username: `teacher`
- Password: `password123`

### Frontend Setup

1. **Navigate to frontend directory:**

   ```bash
   cd teacherdash
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start development mode:**
   ```bash
   npm run dev
   ```

This will start both the React dev server and Electron app.

## Development

### Backend Development

- **Port:** 3001 (configurable via environment variables)
- **Database:** SQLite with automatic initialization
- **Hot Reload:** Nodemon for development

### Frontend Development

- **Dev Server:** Vite on port 5173
- **Electron:** Loads React dev server in development
- **Hot Reload:** Automatic refresh on code changes

## Production Build

### Backend

```bash
cd teacherdash-backend
npm start
```

### Frontend

```bash
cd teacherdash
npm run build
npm start
```

## API Endpoints

All endpoints require JWT authentication (except `/auth/login`)

- `POST /auth/login` - User authentication
- `GET /students` - List all students
- `POST /students` - Create new student
- `PUT /students/:id` - Update student
- `DELETE /students/:id` - Delete student
- `GET /analytics` - Get dashboard statistics

## Database Schema

```sql
CREATE TABLE students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  subject TEXT NOT NULL,
  grade INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3001
JWT_SECRET=your_secret_key_here
DB_FILE=./data/database.sqlite
```

## Troubleshooting

### Common Issues

1. **Port already in use:**

   - Backend will automatically find an available port
   - Check console output for the actual port number

2. **Database errors:**

   - Run `npm run db:init` to recreate the database
   - Ensure the `data/` directory exists

3. **Electron won't start:**
   - Make sure backend is running first
   - Check that React dev server is accessible

### Development Notes

See `DEVELOPMENT_NOTES.md` for detailed information about:

- Technical decisions and architecture
- Problems encountered and solutions
- Future improvements
- Assumptions made

## License

MIT License - see LICENSE file for details
