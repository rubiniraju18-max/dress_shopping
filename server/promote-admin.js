import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const promoteToAdmin = async (email) => {
  try {
    console.log('Connecting to database...');
    console.log('MongoDB URI exists:', !!process.env.MONGODB_URI);

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ Connected to database successfully');

    // First, list all users to help find the correct email
    console.log('\n📋 Listing all users in the database:');
    try {
      const allUsers = await User.find({}, 'name email role').lean();
      console.log('Found', allUsers.length, 'users');
      if (allUsers.length === 0) {
        console.log('No users found in the database.');
        console.log('Please sign up first to create a user account.');
      } else {
        allUsers.forEach((user, index) => {
          console.log(`${index + 1}. Name: ${user.name}, Email: ${user.email}, Role: ${user.role}`);
        });
      }
    } catch (findError) {
      console.error('Error listing users:', findError.message);
    }

    console.log('\nLooking for user with email:', email);
    const user = await User.findOneAndUpdate(
      { email: email },
      { role: 'admin' },
      { new: true }
    );

    if (user) {
      console.log('✅ User found and promoted to admin!');
      console.log('User details:', {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      });
    } else {
      console.log('❌ User not found with email:', email);
      console.log('Please check the email address above and update the script with the correct email.');
    }

    await mongoose.disconnect();
    console.log('Database connection closed');
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.message.includes('authentication failed')) {
      console.error('Authentication failed. Please check your MongoDB credentials.');
    } else if (error.message.includes('getaddrinfo ENOTFOUND')) {
      console.error('Cannot connect to MongoDB. Please check your internet connection and MongoDB URI.');
    }
    console.error('Full error:', error);
  } finally {
    process.exit(0);
  }
};

// Replace 'your-email@example.com' with your actual email
promoteToAdmin('rubiniraju18@gmail.com');
promoteToAdmin('ruby@email.com');
promoteToAdmin('your-email@example.com');