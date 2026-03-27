# Food Ordering App - Setup Guide

## Prerequisites

- Node.js v14 or higher
- MongoDB (local installation or MongoDB Atlas cloud)
- Git (optional)

## Step-by-Step Setup

### 1. Install MongoDB

**Option A: Local MongoDB**
- Download from https://www.mongodb.com/try/download/community
- Follow installation guide for your OS
- MongoDB will run on `mongodb://localhost:27017` by default

**Option B: MongoDB Atlas (Cloud)**
- Create account at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string
- Replace in `.env` file

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your settings
# Set MONGODB_URI if using non-local MongoDB
# MONGODB_URI=your_connection_string_here

# Start MongoDB (if local)
# mongod

# Start backend server
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

### 3. Frontend Setup

```bash
# Open new terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

This will open http://localhost:3000 in your browser.

## Testing the Application

1. **Register a User**
   - Click "Register" link
   - Fill in name, email, password
   - Redirected to login page

2. **Login**
   - Enter your credentials
   - Token saved to localStorage
   - Redirected to home page

3. **Add Restaurants (Admin/Backend)**
   - POST to http://localhost:5000/api/restaurants
   - Example:
   ```json
   {
     "name": "Pizza Palace",
     "description": "Best pizza in town",
     "address": "123 Main St",
     "phone": "555-1234",
     "cuisineType": "Italian",
     "rating": 4.5,
     "isOpen": true
   }
   ```

4. **Add Menu Items**
   - POST to http://localhost:5000/api/menus
   - Include restaurantId
   - Example:
   ```json
   {
     "restaurantId": "restaurant_id",
     "name": "Margherita Pizza",
     "price": 12.99,
     "description": "Classic pizza",
     "category": "Pizza",
     "vegetarian": true,
     "available": true
   }
   ```

5. **Browse and Order**
   - Home page shows all restaurants
   - Click restaurant to see menu
   - Add items to cart
   - Go to checkout
   - Place order

## Troubleshooting

### Backend won't start
- Check if port 5000 is in use: `netstat -ano | findstr :5000`
- Verify MongoDB is running
- Check `.env` file configuration

### Frontend shows API errors
- Ensure backend is running on port 5000
- Check browser console for errors
- Verify proxy setting in `frontend/package.json`

### MongoDB connection error
- Verify MongoDB connection string in `.env`
- Check if MongoDB service is running
- For Atlas, whitelist your IP address

### Port already in use
- Backend: `npm run dev` on different port by setting PORT in `.env`
- Frontend: React will prompt to use different port

## Stopping Services

- Backend: Press Ctrl+C in terminal
- Frontend: Press Ctrl+C in terminal
- MongoDB: Depends on installation method

## Next Steps

1. Add real restaurant data
2. Implement payment gateway
3. Add real-time notifications
4. Build admin dashboard
5. Deploy to hosting platform

## Helpful Resources

- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Mongoose Documentation](https://mongoosejs.com)
