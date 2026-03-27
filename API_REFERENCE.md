# API Reference

## Base URL
`http://localhost:5000/api`

## Authentication
Include JWT token in request header:
```
Authorization: Bearer <token>
```

## User Routes

### Register User
```
POST /users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 201 Created
{
  "message": "User created successfully"
}
```

### Login User
```
POST /users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userId": "user_id_here"
}
```

### Get User Profile
```
GET /users/:id

Response: 200 OK
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "address": "123 Main St",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Restaurant Routes

### Get All Restaurants
```
GET /restaurants

Response: 200 OK
[
  {
    "_id": "rest_id",
    "name": "Pizza Palace",
    "description": "Best pizza in town",
    "address": "123 Main St",
    "phone": "555-1234",
    "cuisineType": "Italian",
    "rating": 4.5,
    "image": "url",
    "isOpen": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### Get Restaurant by ID
```
GET /restaurants/:id

Response: 200 OK
{
  "_id": "rest_id",
  "name": "Pizza Palace",
  ...
}
```

### Create Restaurant
```
POST /restaurants
Content-Type: application/json

{
  "name": "Pizza Palace",
  "description": "Best pizza in town",
  "address": "123 Main St",
  "phone": "555-1234",
  "cuisineType": "Italian",
  "rating": 4.5,
  "isOpen": true
}

Response: 201 Created
{
  "_id": "rest_id",
  ...
}
```

### Update Restaurant
```
PUT /restaurants/:id
Content-Type: application/json

{
  "rating": 4.8,
  "isOpen": false
}

Response: 200 OK
{
  "_id": "rest_id",
  ...
}
```

## Menu Routes

### Get Menu Items for Restaurant
```
GET /menus/:restaurantId

Response: 200 OK
[
  {
    "_id": "item_id",
    "restaurantId": "rest_id",
    "name": "Margherita Pizza",
    "description": "Classic pizza",
    "price": 12.99,
    "category": "Pizza",
    "image": "url",
    "vegetarian": true,
    "available": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### Create Menu Item
```
POST /menus
Content-Type: application/json

{
  "restaurantId": "rest_id",
  "name": "Margherita Pizza",
  "description": "Classic pizza",
  "price": 12.99,
  "category": "Pizza",
  "vegetarian": true,
  "available": true
}

Response: 201 Created
{
  "_id": "item_id",
  ...
}
```

### Update Menu Item
```
PUT /menus/:id
Content-Type: application/json

{
  "price": 13.99,
  "available": false
}

Response: 200 OK
{
  "_id": "item_id",
  ...
}
```

## Order Routes

### Get User's Orders
```
GET /orders/user/:userId

Response: 200 OK
[
  {
    "_id": "order_id",
    "userId": "user_id",
    "restaurantId": {...},
    "items": [...],
    "totalPrice": 45.99,
    "status": "Pending",
    "deliveryAddress": "456 Oak St",
    "estimatedDeliveryTime": "2024-01-01T00:30:00.000Z",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### Get Order by ID
```
GET /orders/:id

Response: 200 OK
{
  "_id": "order_id",
  ...
}
```

### Create Order
```
POST /orders
Content-Type: application/json

{
  "userId": "user_id",
  "restaurantId": "rest_id",
  "items": [
    {
      "menuItemId": "item_id",
      "name": "Pizza",
      "price": 12.99,
      "quantity": 2
    }
  ],
  "totalPrice": 25.98,
  "deliveryAddress": "456 Oak St",
  "estimatedDeliveryTime": "2024-01-01T00:30:00.000Z"
}

Response: 201 Created
{
  "_id": "order_id",
  ...
}
```

### Update Order Status
```
PUT /orders/:id
Content-Type: application/json

{
  "status": "Preparing"
}

Response: 200 OK
{
  "_id": "order_id",
  "status": "Preparing",
  ...
}
```

## Order Status Values
- Pending
- Accepted
- Preparing
- Ready
- Delivered
- Cancelled

## Error Responses

### 400 Bad Request
```json
{
  "message": "Error message describing what went wrong"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error message"
}
```
