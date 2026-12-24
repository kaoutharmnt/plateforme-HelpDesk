import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/database.js';

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`HelpDesk API : http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Connexion MongoDB impossible :', error);
    process.exit(1);
  }
}

start();