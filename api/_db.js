// api/_db.js
const mongoose = require('mongoose');

let cached = global._mongo; // cached connection across lambda invocations

/**
 * Connect to MongoDB database with connection pooling for serverless
 * Reuses existing connections to improve performance and avoid connection limits
 * @param {string} uri - MongoDB connection URI
 * @returns {Promise<Object>} Cached connection object
 */
async function connectToDatabase(uri) {
    if (cached && cached.isConnected) {
        return cached;
    }

    if (!uri) {
        throw new Error('MONGODB_URI not set');
    }

    const opts = {
        // Recommended options for serverless
        bufferCommands: false,
    };

    await mongoose.connect(uri, opts);
    cached = { conn: mongoose, isConnected: true };
    global._mongo = cached;
    return cached;
}

module.exports = { connectToDatabase, mongoose };
