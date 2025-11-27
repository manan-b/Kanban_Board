import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './services/db.js';
import tasksRouter from './routes/tasks.js';

// Load environment variables from .env file
dotenv.config();

// Initialize Express application
const app = express();
// Set port from environment variable or default to 5000
const PORT = process.env.PORT || 5000;

// Middleware
// Enable Cross-Origin Resource Sharing
app.use(cors());
// Parse JSON request bodies
app.use(express.json());
// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB database
const dbConnection = await connectDB();

// Routes
// Mount tasks router at /api/tasks
app.use('/api/tasks', tasksRouter);

// Health check endpoint to verify server status
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Kanban API is running',
        mongodb: dbConnection ? 'connected' : 'not connected',
    });
});

// Error handling middleware
// Catches any errors passed to next()
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        message: 'Something went wrong!',
        // Only show detailed error in development mode
        error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
});

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📋 Health check: http://localhost:${PORT}/api/health`);
    if (!dbConnection) {
        console.log('💡 Tip: Set MONGODB_URI in .env to enable database persistence');
    }
});
