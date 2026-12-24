import express from 'express';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  return res.json({ name: 'HelpDesk API', version: '1.0' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tickets', ticketRoutes);

app.use((req, res) => {
  return res.status(404).json({ message: 'Route introuvable' });
});

export default app;