require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const sampleProducts = require('../config/defaultProducts');

const seedDB = async () => {
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Database connected successfully.');

    // Clear existing collections
    console.log('Clearing existing database collections...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Cart.deleteMany({});
    await Order.deleteMany({});
    console.log('Database cleared.');

    // Seed Users
    console.log('Seeding users...');
    
    // Admin user
    const adminUser = await User.create({
      name: 'ShopEZ Admin',
      email: 'admin@shopez.com',
      password: 'Admin123!',
      isAdmin: true,
    });
    console.log(`Admin user seeded: ${adminUser.email}`);

    // Regular customer user
    const regularUser = await User.create({
      name: 'John Doe',
      email: 'user@shopez.com',
      password: 'User123!',
      isAdmin: false,
    });
    console.log(`Regular customer user seeded: ${regularUser.email}`);

    // Seed Products
    console.log('Seeding products...');
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${createdProducts.length} products successfully.`);

    // Initialize blank carts for users
    await Cart.create({ user: adminUser._id, items: [] });
    await Cart.create({ user: regularUser._id, items: [] });
    console.log('Initial carts generated.');

    console.log('Database Seeding Completed Successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
