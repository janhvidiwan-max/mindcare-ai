# Testing Guide for MindCare AI

MindCare AI is built with enterprise quality in mind, emphasizing rigorous testing.

## 1. Unit Testing (Backend & Frontend)
We use **Jest** for backend Node.js testing and **Vitest / React Testing Library** for the Next.js frontend.

### To setup testing (Future expansion):
```bash
cd backend
npm install --save-dev jest @types/jest ts-jest supertest
npx ts-jest config:init
```

## 2. Testing Scenarios to Implement

### Authentication
- Should successfully register a new user with valid data.
- Should hash the password before saving to the database.
- Should reject registration with an existing email.
- Should issue a valid JWT upon successful login.

### AI Integration
- Should mock the FastAPI response during unit tests.
- Should properly fail gracefully if the Python AI service is down.

### E2E Testing (Cypress / Playwright)
Use Playwright to run end-to-end user flows:
1. User navigates to `/register`.
2. Completes signup, redirected to `/dashboard`.
3. Opens `/dashboard/mood`, clicks 'Happy' Emoji, sets stress to 2, saves.
4. Verifies the Recharts graph updates.
5. Opens AI Journal, writes an entry, and verifies AI Insights panel appears.
