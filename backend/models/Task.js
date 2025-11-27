import mongoose from 'mongoose';

// Define the schema for the Task model
const taskSchema = new mongoose.Schema(
    {
        // Title of the task (required)
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true, // Removes whitespace from both ends
        },
        // Detailed description of the task (optional)
        description: {
            type: String,
            trim: true,
            default: '',
        },
        // Current status of the task
        status: {
            type: String,
            enum: ['TODO', 'IN_PROGRESS', 'DONE'], // Allowed values
            default: 'TODO',
            required: true,
        },
    },
    {
        // Automatically add createdAt and updatedAt fields
        timestamps: true,
    }
);

// Create the Mongoose model from the schema
const Task = mongoose.model('Task', taskSchema);

export default Task;
