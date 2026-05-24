import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

const PORT = process.env.PORT || 5000;
const app = express();

dotenv.config();

app.use(cors())
app.use(express.json())

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server running on port http://localhost:${PORT}`);
        })
    })
    .catch((err) => console.error('MongoDB connection error:', err));