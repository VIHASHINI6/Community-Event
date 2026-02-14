# Community Events Management System

A full-stack web application for managing community events in apartments and colleges.

## Features

- User authentication (Register/Login)
- Create and manage events
- Event registration system
- View registered events
- Track event capacity
- View registrations for organized events

## Tech Stack

**Frontend:**
- React 18
- Vite
- TailwindCSS
- React Router
- Axios

**Backend:**
- Node.js
- Express
- SQLite
- JWT Authentication
- bcryptjs

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on http://localhost:3000

## Usage

1. Register a new account
2. Login with your credentials
3. Browse available events on the home page
4. Create new events using the "Create Event" button
5. Register for events you're interested in
6. View your registered events in "My Events"
7. Manage events you've organized in "My Organized"
8. View registrations for your events

## API Endpoints

### Authentication
- POST /api/register - Register new user
- POST /api/login - Login user

### Events
- GET /api/events - Get all events
- GET /api/events/:id - Get event by ID
- POST /api/events - Create new event (protected)
- PUT /api/events/:id - Update event (protected)
- DELETE /api/events/:id - Delete event (protected)

### Registrations
- POST /api/events/:id/register - Register for event (protected)
- DELETE /api/events/:id/register - Unregister from event (protected)
- GET /api/my-events - Get user's registered events (protected)
- GET /api/my-organized-events - Get user's organized events (protected)
- GET /api/events/:id/registrations - Get event registrations (protected)

## Database Schema

### Users Table
- id (Primary Key)
- name
- email (Unique)
- password (Hashed)
- role
- created_at

### Events Table
- id (Primary Key)
- title
- description
- date
- time
- location
- capacity
- image_url
- organizer_id (Foreign Key)
- created_at

### Registrations Table
- id (Primary Key)
- event_id (Foreign Key)
- user_id (Foreign Key)
- registered_at
- Unique constraint on (event_id, user_id)

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected routes
- Input validation
- CORS enabled

## Future Enhancements

- Email notifications
- Event categories
- Search and filter functionality
- Event comments and ratings
- Image upload functionality
- Calendar view
- Export registrations to CSV
