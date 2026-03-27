const mongoose = require('mongoose');
require('dotenv').config();

const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/food-ordering');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Restaurant.deleteMany({});
    await MenuItem.deleteMany({});
    console.log('Cleared existing data');

    // Create restaurants
    const restaurants = await Restaurant.insertMany([
      {
        name: 'Taj Mahal Indian Cuisine',
        description: 'Authentic Indian food with traditional recipes',
        address: '123 Main Street, Downtown',
        phone: '555-0101',
        cuisineType: 'Indian',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1585238341710-4dd0e06ed53b?w=500',
        isOpen: true
      },
      {
        name: 'Pizza Palace',
        description: 'Wood-fired pizzas and Italian pasta',
        address: '456 Oak Avenue, Midtown',
        phone: '555-0102',
        cuisineType: 'Italian',
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500',
        isOpen: true
      },
      {
        name: 'Dragon Palace',
        description: 'Authentic Chinese cuisine',
        address: '789 Pine Road, Uptown',
        phone: '555-0103',
        cuisineType: 'Chinese',
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b0?w=500',
        isOpen: true
      },
      {
        name: 'Burger Barn',
        description: 'Classic American burgers and fries',
        address: '321 Elm Street, Downtown',
        phone: '555-0104',
        cuisineType: 'American',
        rating: 4.3,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
        isOpen: true
      },
      {
        name: 'Sushi Master',
        description: 'Fresh Japanese sushi and rolls',
        address: '654 Maple Drive, Riverside',
        phone: '555-0105',
        cuisineType: 'Japanese',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=500',
        isOpen: true
      }
    ]);

    console.log('✓ Created 5 restaurants');

    // Create menu items for each restaurant
    const menuItems = [];

    // Taj Mahal - Indian
    const tajMahalId = restaurants[0]._id;
    menuItems.push(
      { restaurantId: tajMahalId, name: 'Butter Chicken', description: 'Tender chicken in creamy butter sauce', price: 14.99, category: 'Curries', vegetarian: false, available: true },
      { restaurantId: tajMahalId, name: 'Paneer Tikka Masala', description: 'Fresh paneer cheese in tomato sauce', price: 12.99, category: 'Curries', vegetarian: true, available: true },
      { restaurantId: tajMahalId, name: 'Biryani', description: 'Fragrant rice with spiced meat', price: 13.99, category: 'Rice Dishes', vegetarian: false, available: true },
      { restaurantId: tajMahalId, name: 'Samosa', description: 'Crispy pastry with spiced filling', price: 5.99, category: 'Appetizers', vegetarian: true, available: true },
      { restaurantId: tajMahalId, name: 'Naan Bread', description: 'Soft Indian bread', price: 3.99, category: 'Bread', vegetarian: true, available: true }
    );

    // Pizza Palace - Italian
    const pizzaPalaceId = restaurants[1]._id;
    menuItems.push(
      { restaurantId: pizzaPalaceId, name: 'Margherita Pizza', description: 'Fresh mozzarella and basil', price: 12.99, category: 'Pizza', vegetarian: true, available: true },
      { restaurantId: pizzaPalaceId, name: 'Pepperoni Pizza', description: 'Classic pepperoni and cheese', price: 13.99, category: 'Pizza', vegetarian: false, available: true },
      { restaurantId: pizzaPalaceId, name: 'Spaghetti Carbonara', description: 'Creamy pasta with pancetta', price: 11.99, category: 'Pasta', vegetarian: false, available: true },
      { restaurantId: pizzaPalaceId, name: 'Fettuccine Alfredo', description: 'Rich and creamy sauce', price: 10.99, category: 'Pasta', vegetarian: true, available: true },
      { restaurantId: pizzaPalaceId, name: 'Garlic Bread', description: 'Crispy bread with garlic butter', price: 4.99, category: 'Appetizers', vegetarian: true, available: true }
    );

    // Dragon Palace - Chinese
    const dragonPalaceId = restaurants[2]._id;
    menuItems.push(
      { restaurantId: dragonPalaceId, name: 'Kung Pao Chicken', description: 'Spicy chicken with peanuts', price: 12.99, category: 'Main Courses', vegetarian: false, available: true },
      { restaurantId: dragonPalaceId, name: 'Vegetable Fried Rice', description: 'Fluffy rice with mixed vegetables', price: 9.99, category: 'Rice', vegetarian: true, available: true },
      { restaurantId: dragonPalaceId, name: 'Sweet and Sour Pork', description: 'Crispy pork in sweet sauce', price: 11.99, category: 'Main Courses', vegetarian: false, available: true },
      { restaurantId: dragonPalaceId, name: 'Spring Rolls', description: 'Crispy rolls with vegetables and meat', price: 6.99, category: 'Appetizers', vegetarian: false, available: true },
      { restaurantId: dragonPalaceId, name: 'Egg Drop Soup', description: 'Light broth with egg', price: 5.99, category: 'Soups', vegetarian: true, available: true }
    );

    // Burger Barn - American
    const burgerBarnId = restaurants[3]._id;
    menuItems.push(
      { restaurantId: burgerBarnId, name: 'Classic Burger', description: 'Beef patty with lettuce and tomato', price: 10.99, category: 'Burgers', vegetarian: false, available: true },
      { restaurantId: burgerBarnId, name: 'Cheese Burger', description: 'Burger with melted cheese', price: 11.99, category: 'Burgers', vegetarian: false, available: true },
      { restaurantId: burgerBarnId, name: 'Bacon Burger', description: 'Burger with crispy bacon', price: 12.99, category: 'Burgers', vegetarian: false, available: true },
      { restaurantId: burgerBarnId, name: 'French Fries', description: 'Crispy golden fries', price: 5.99, category: 'Sides', vegetarian: true, available: true },
      { restaurantId: burgerBarnId, name: 'Milkshake', description: 'Creamy vanilla milkshake', price: 6.99, category: 'Beverages', vegetarian: true, available: true }
    );

    // Sushi Master - Japanese
    const sushiMasterId = restaurants[4]._id;
    menuItems.push(
      { restaurantId: sushiMasterId, name: 'California Roll', description: 'Crab, avocado, and cucumber', price: 9.99, category: 'Rolls', vegetarian: false, available: true },
      { restaurantId: sushiMasterId, name: 'Spicy Tuna Roll', description: 'Spicy tuna with cucumber', price: 10.99, category: 'Rolls', vegetarian: false, available: true },
      { restaurantId: sushiMasterId, name: 'Vegetable Roll', description: 'Cucumber, avocado, and carrots', price: 8.99, category: 'Rolls', vegetarian: true, available: true },
      { restaurantId: sushiMasterId, name: 'Salmon Nigiri', description: 'Fresh salmon over rice', price: 11.99, category: 'Nigiri', vegetarian: false, available: true },
      { restaurantId: sushiMasterId, name: 'Miso Soup', description: 'Traditional soybean soup', price: 4.99, category: 'Soups', vegetarian: true, available: true }
    );

    await MenuItem.insertMany(menuItems);
    console.log(`✓ Created ${menuItems.length} menu items`);

    console.log('\n✓ Database seeded successfully!');
    console.log(`✓ ${restaurants.length} restaurants added`);
    console.log(`✓ ${menuItems.length} menu items added`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
