# Food Ordering App - Copilot Instructions

This document provides guidance for working with the Food Ordering App full stack application.

## Project Overview

This is a full-stack MERN (MongoDB, Express, React, Node.js) food ordering application with:

- **Frontend**: React-based UI with routing and context management
- **Backend**: Express API with MongoDB integration
- **Features**: User auth, restaurant browsing, menu viewing, cart management, order checkout, and order tracking

## Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Quick Start

1. **Backend Setup**:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI
   npm run dev
   ```

2. **Frontend Setup** (in new terminal):
   ```bash
   cd frontend
   npm install
   npm start
   ```

The app will be available at `http://localhost:3000`

## Project Structure

```
backend/
  ├── models/          # Mongoose schemas (User, Restaurant, MenuItem, Order)
  ├── routes/          # API route handlers
  ├── middleware/      # Authentication & validation
  ├── controllers/     # Business logic
  ├── server.js        # Express server entry point
  └── package.json

frontend/
  ├── src/
  │   ├── components/  # Reusable components (MenuItem, Cart, Header, etc.)
  │   ├── pages/       # Full page components (Home, Checkout, Orders, etc.)
  │   ├── context/     # React Context (CartContext)
  │   ├── services/    # API integration (api.js)
  │   ├── styles/      # CSS files
  │   ├── App.js       # Main app routing
  │   └── index.js     # React entry point
  └── package.json
```

## Key Features to Work With

### Frontend Features
- **Authentication**: Login/Register pages
- **Restaurant Browsing**: Home page with restaurant cards
- **Menu Viewing**: RestaurantDetail page showing menu items
- **Shopping Cart**: Add/remove items with quantity management
- **Checkout**: Place orders with delivery details
- **Order Tracking**: View current and past orders

### Backend Routes
- `/api/users` - Authentication & user management
- `/api/restaurants` - Restaurant CRUD operations
- `/api/menus` - Menu item management
- `/api/orders` - Order management & tracking

## Common Tasks

### Adding a New Feature
1. Create API route in `backend/routes/`
2. Create service function in `frontend/src/services/api.js`
3. Create relevant components/pages
4. Add routing in `frontend/src/App.js`

### Connecting to Database
- Update `MONGODB_URI` in `.env` file
- MongoDB models are in `backend/models/`
- Use Mongoose for all database operations

### Styling
- All CSS files are in `frontend/src/styles/`
- Uses a simple CSS approach (no CSS-in-JS framework)
- Responsive design with CSS Grid and Flexbox

## Important Notes

- Backend runs on port 5000
- Frontend runs on port 3000
- JWT tokens are stored in localStorage
- MongoDB connection string should be in `.env`
- Frontend proxy is set to `http://localhost:5000` in package.json
