const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected for seeding'))
.catch(err => console.log(err));

const products = [
  {
    name: 'Classic Dark Chocolate',
    description: 'Rich, smooth, and perfectly balanced 70% dark chocolate.',
    price: 15.99,
    category: 'chocolate',
    imageUrl: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    stock: 50
  },
  {
    name: 'Milk Chocolate Truffles',
    description: 'Melt-in-your-mouth milk chocolate truffles with a creamy center.',
    price: 18.50,
    category: 'chocolate',
    imageUrl: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    stock: 40
  },
  {
    name: 'Caramel Pecan Fudge',
    description: 'Homemade fudge with buttery caramel and toasted pecans.',
    price: 12.00,
    category: 'fudge',
    imageUrl: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    stock: 30
  },
  {
    name: 'Vanilla Bean Fudge',
    description: 'Classic creamy vanilla fudge made with real vanilla beans.',
    price: 10.50,
    category: 'fudge',
    imageUrl: 'https://images.unsplash.com/photo-1600326145359-3a44909d1a39?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    stock: 35
  },
  {
    name: 'Chunky Chocolate Chip Cookies',
    description: 'Freshly baked cookies loaded with huge chocolate chunks.',
    price: 8.99,
    category: 'cookie',
    imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    stock: 60
  },
  {
    name: 'Double Chocolate Macadamia Cookies',
    description: 'Rich chocolate cookies with crunchy macadamia nuts.',
    price: 9.99,
    category: 'cookie',
    imageUrl: 'https://images.unsplash.com/photo-1605335967732-b7a42ec3400a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    stock: 45
  }
];

const seedDB = async () => {
  try {
    await Product.deleteMany({});
    await User.deleteMany({});
    await Product.insertMany(products);
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    await User.create({
      name: 'Admin User',
      email: 'admin@delicious.com',
      password: hashedPassword,
      isAdmin: true
    });
    
    console.log('Database Seeded Successfully');
    process.exit();
  } catch (error) {
    console.log('Error seeding DB', error);
    process.exit(1);
  }
};

seedDB();
