const mongoose = require('mongoose');

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.mongodb)
    console.log('MongoDB is connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};

