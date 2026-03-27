# Food Ordering App 🍔

A full stack web application for ordering food from restaurants. Built with React (frontend), Node.js/Express (backend), and MongoDB (database).

## Features

✅ User Authentication (Register/Login)
✅ Browse Restaurants
✅ View Menu Items
✅ Shopping Cart
✅ Checkout & Order Placement
✅ Order Tracking
✅ Real-time Order Status Updates

## Tech Stack

**Frontend:**
- React 18
- React Router
- Axios
- CSS

**Backend:**
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Bcrypt for password hashing

## Project Structure

```
food-ordering-app/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Express middleware
│   ├── controllers/     # Business logic
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Context API
│   │   ├── services/    # API services
│   │   ├── styles/      # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
└── README.md
```

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (use `.env.example` as template):
```bash
MONGODB_URI=mongodb://localhost:27017/food-ordering
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

4. Start MongoDB (make sure it's running)

5. Run the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user profile

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant details
- `POST /api/restaurants` - Create restaurant (admin)
- `PUT /api/restaurants/:id` - Update restaurant (admin)

### Menus
- `GET /api/menus/:restaurantId` - Get menu items for restaurant
- `POST /api/menus` - Create menu item (admin)
- `PUT /api/menus/:id` - Update menu item (admin)

### Orders
- `GET /api/orders/user/:userId` - Get user's orders
- `GET /api/orders/:id` - Get order details
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status

## Usage

1. **Register** - Create a new account
2. **Browse** - View available restaurants
3. **Browse Menu** - Click on a restaurant to see its menu
4. **Add Items** - Add items to your cart
5. **Checkout** - Review cart and place order
6. **Track Order** - View order status and delivery info

## Database Models

### User
```
- name
- email (unique)
- password (hashed)
- phone
- address
- createdAt
```

### Restaurant
```
- name
- description
- address
- phone
- cuisineType
- rating
- image
- isOpen
- createdAt
```

### MenuItem
```
- restaurantId (ref: Restaurant)
- name
- description
- price
- category
- image
- vegetarian
- available
- createdAt
```

### Order
```
- userId (ref: User)
- restaurantId (ref: Restaurant)
- items (array of menu items)
- totalPrice
- status (Pending, Accepted, Preparing, Ready, Delivered, Cancelled)
- deliveryAddress
- estimatedDeliveryTime
- createdAt
- updatedAt
```

## Future Enhancements

- Payment Gateway Integration (Stripe/PayPal)
- Real-time Notifications
- User Reviews & Ratings
- Advanced Search & Filtering
- Admin Dashboard
- Restaurant Management Panel
- Delivery Partner App
- Push Notifications
- Order History & Favorites

## License

MIT License

## Contributing

Contributions are welcome! Feel free to submit pull requests.

## Support

For support, email support@foodorderingapp.com
