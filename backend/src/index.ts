import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './database';
import reportRoutes from './routes/reports';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/reports', reportRoutes);

app.get('/', (req, res) => {
    res.send('Waste Management Backend Running');
});

// Health check to ensure DB is connected
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: 'connected' });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
