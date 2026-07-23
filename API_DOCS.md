# MindCare API Documentation

Base URL: `http://localhost:5000/api`

*All routes except `/auth/register` and `/auth/login` require a `Bearer <token>` in the Authorization header.*

## Authentication (`/auth`)

### `POST /register`
Registers a new user.
- **Body**: `{ "email": "j@example.com", "password": "123", "firstName": "Jane", "lastName": "Doe" }`
- **Response**: `{ id, email, token }`

### `POST /login`
Authenticates a user.
- **Body**: `{ "email": "j@example.com", "password": "123" }`
- **Response**: `{ id, email, token }`

### `GET /profile`
Gets the authenticated user's profile.

---

## Wellness (`/wellness`)

### `POST /mood`
Add a daily mood entry.
- **Body**: `{ "moodValue": 4, "stressLevel": 3, "energyLevel": 8, "notes": "Great day" }`

### `GET /mood`
Returns the user's past 30 mood entries, ordered by newest first.

### `POST /habits`
Create a new habit to track.
- **Body**: `{ "name": "Drink Water", "description": "2L daily", "frequency": "DAILY" }`

### `GET /habits`
Returns all habits and their associated completion logs.

---

## AI Journal (`/journal`)

### `POST /`
Creates a journal entry and triggers the Python AI Service for real-time sentiment and emotion analysis.
- **Body**: `{ "title": "My morning", "content": "I feel slightly stressed about work." }`
- **Response**: Returns the created Journal document, including AI-generated `sentiment`, `emotion`, and `keywords`.

### `GET /`
Returns all journal entries stored in MongoDB.

---

## AI Chatbot (`/chat`)

### `POST /`
Sends a message to the AI Companion.
- **Body**: `{ "message": "I'm having a hard time focusing today." }`
- **Response**: `{ "reply": "I hear you. Tell me more about that." }`

### `GET /`
Retrieves the complete chat history session from MongoDB for the current user.
