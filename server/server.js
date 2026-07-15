require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Connect to Database & Auto-Seed
const initializeDatabase = async () => {
  await connectDB();
  
  // Auto-seed if database is empty
  try {
    const Product = require('./models/Product');
    const User = require('./models/User');
    const Cart = require('./models/Cart');
    const defaultProducts = require('./config/defaultProducts');

    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('Database is empty. Running auto-seeding...');
      
      // Admin user
      const adminUser = await User.create({
        name: 'ShopEZ Admin',
        email: 'admin@shopez.com',
        password: 'Admin123!', // pre-save hook will hash it
        isAdmin: true,
      });
      console.log(`Admin user seeded: admin@shopez.com / Admin123!`);

      // Regular customer user
      const regularUser = await User.create({
        name: 'John Doe',
        email: 'user@shopez.com',
        password: 'User123!',
        isAdmin: false,
      });
      console.log(`Regular customer user seeded: user@shopez.com / User123!`);

      // Seed Products
      const createdProducts = await Product.insertMany(defaultProducts);
      console.log(`Seeded ${createdProducts.length} products successfully.`);

      // Initialize blank carts for users
      await Cart.create({ user: adminUser._id, items: [] });
      await Cart.create({ user: regularUser._id, items: [] });
      console.log('Initial carts generated.');
    } else {
      console.log(`Database already has ${productCount} products. Skipping seeding.`);
    }
  } catch (seedError) {
    console.error(`Auto-seeding failed: ${seedError.message}`);
  }
};

initializeDatabase();


// CORS configuration - Allow all connections for simplicity in local environments,
// but specify origin if needed. React Vite defaults to port 5173.
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'ShopEZ Server is healthy and running.' });
});

// Root Route fallback
app.get('/', (req, res) => {
  res.send('ShopEZ API Server is running.');
});

// Custom 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({ message: `Not Found - ${req.originalUrl}` });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ShopEZ Server running on port ${PORT}`);
});
