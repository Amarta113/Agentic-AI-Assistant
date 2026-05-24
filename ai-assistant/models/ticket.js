import mongoose from 'mongoose'

const ticketSchema = new mongoose.Schema({
    title: {type: String, required: true},
    description: {type: String, required: true},
    status: {type: String, enum: ['open', 'in_progress', 'closed'], default: 'TODO'},
    createdAt: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User'},
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        default: null},
    priority: String, 
    deadline: Date, 
    helpfulNotes: String,
    relatedSkills: [String],
    createdAt: {type: Date, default: Date.now},
    
})

export default mongoose.model('User', ticketSchema)