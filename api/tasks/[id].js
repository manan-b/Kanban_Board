// api/tasks/[id].js
const { connectToDatabase, mongoose } = require('../_db');

const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    status: { type: String, enum: ['TODO', 'IN_PROGRESS', 'DONE'], default: 'TODO' }
}, { timestamps: true });

const Task = mongoose.models.Task || mongoose.model('Task', TaskSchema);

/**
 * Serverless function handler for PUT and DELETE /api/tasks/:id
 * @param {Object} req - Request object with query.id
 * @param {Object} res - Response object
 */
module.exports = async function handler(req, res) {
    const { method } = req;
    const { id } = req.query; // Vercel provides query params
    const MONGODB_URI = process.env.MONGODB_URI;

    try {
        if (!MONGODB_URI) return res.status(500).json({ error: 'No DB configured' });

        await connectToDatabase(MONGODB_URI);

        if (method === 'PUT') {
            const updated = await Task.findByIdAndUpdate(id, req.body, { new: true });
            if (!updated) return res.status(404).json({ error: 'Not found' });
            return res.status(200).json(updated);
        }

        if (method === 'DELETE') {
            await Task.findByIdAndDelete(id);
            return res.status(204).send('');
        }

        res.setHeader('Allow', ['PUT', 'DELETE']);
        return res.status(405).end(`Method ${method} Not Allowed`);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error', details: err.message });
    }
};
