const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://glaces-de-noona.vercel.app',  // Vous changerez le nom plus tard
    'https://glaces-de-noona-frontend.onrender.com'
  ],
  credentials: true
}));
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin', require('./routes/admin'));
app.get('/', (req, res) => {
  res.json({ message: '🍦 API LES GLACES DE NOONA - Opérationnelle !' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`🍨 LES GLACES DE NOONA - Back-End prêt !`);
});
