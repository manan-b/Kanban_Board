import mongoose from 'mongoose';

/**
 * Connect to MongoDB database
 * Establishes a connection using Mongoose and handles connection errors
 * @returns {Promise<mongoose.Connection|null>} The database connection or null if failed
 */
const connectDB = async () => {
    try {
        // Get connection string from environment variables
        const mongoURI = process.env.MONGODB_URI;

        // Check if URI is provided
        if (!mongoURI) {
            console.warn('⚠️  MONGODB_URI not set in .env file');
            console.warn('⚠️  Backend will not be available. Frontend will use localStorage only.');
            return null;
        }

        // Attempt to connect to MongoDB
        const conn = await mongoose.connect(mongoURI);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        // Handle connection errors gracefully
        console.error('❌ MongoDB connection error:', error.message);
        console.warn('⚠️  Backend will not be available. Frontend will use localStorage only.');
        return null;
    }
};

export default connectDB;
