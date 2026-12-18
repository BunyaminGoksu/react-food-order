# ReactFood – Food Order App

A small food ordering app: browse meals, manage a cart and place an order that is sent to a Node.js/Express backend.

> **Note:** This project was built while following Academind's *React – The Complete Guide* course (Maximilian Schwarzmüller). The app structure and the backend come from the course.

## Features

- Meals list loaded from the backend
- Cart with add / remove and quantity updates
- Checkout form with built-in HTML validation
- Loading, error and success states for every request

## Tech Stack

**Frontend:** React 19, Vite
- Context API + `useReducer` for cart state
- `useActionState` for the checkout form
- Custom `useHttp` hook for data fetching
- Native `<dialog>` modals rendered with portals

**Backend:** Node.js, Express (orders are stored in a JSON file)

## Getting Started

Requires Node.js 18 or newer. The backend and the frontend run in two separate terminals.

**1. Backend** (runs on `http://localhost:3000`)

```bash
cd backend
npm install
npm start
```

**2. Frontend** (runs on `http://localhost:5173`)

```bash
npm install
npm run dev
```

## Project Structure

```
├── backend/          # Express API (/meals, /orders) and meal images
├── public/
└── src/
    ├── components/   # Header, Meals, Cart, Checkout and UI components
    ├── hooks/        # useHttp
    ├── store/        # CartContext, UserProgressContext
    └── util/         # currency formatting
```

## Known Limitations & Next Steps

- [ ] Calculate prices and the order total on the server instead of trusting prices sent by the client
- [ ] Keep the checkout form values when a request fails
- [ ] Move the API URL into an environment variable
- [ ] Fix the backend validation so it also catches missing (`undefined`) fields
