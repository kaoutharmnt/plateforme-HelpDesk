import express from 'express';
import ticketRoutes from './routes/ticketRoutes.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  return res.json({ name: 'HelpDesk API', version: '1.0' });
});

app.use('/api/tickets', ticketRoutes);

export default app;