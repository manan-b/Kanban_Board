// api/tasks/index.js
const { connectToDatabase, mongoose } = require('../_db');

const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    status: { type: String, enum: ['TODO', 'IN_PROGRESS', 'DONE'], default: 'TODO' }
}, { timestamps: true });

const Task = mongoose.models.Task || mongoose.model('Task', TaskSchema);

/**
 * Serverless function handler for GET and POST /api/tasks
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 */
module.exports = async function handler(req, res) {
    const { method } = req;
    const MONGODB_URI = process.env.MONGODB_URI;

    try {
        // If MONGODB_URI not provided, return 503 or allow fallback
        if (!MONGODB_URI) {
            // Allow returning empty list so frontend can fallback to localStorage
            if (method === 'GET') return res.status(200).json([]);
            return res.status(500).json({ error: 'No DB configured' });
        }

        await connectToDatabase(MONGODB_URI);

        if (method === 'GET') {
            const tasks = await Task.find().sort({ createdAt: 1 });
            return res.status(200).json(tasks);
        }

        if (method === 'POST') {
            const { title, description, status } = req.body;
            if (!title) return res.status(400).json({ error: 'Title required' });
            const created = await Task.create({ title, description, status });
            return res.status(201).json(created);
        }

        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).end(`Method ${method} Not Allowed`);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error', details: err.message });
    }
};
