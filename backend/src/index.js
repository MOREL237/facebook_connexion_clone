const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const pool = require('./config/db');
const User = require('./models/User');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Serveur fonctionnel', timestamp: new Date() });
});

const initDB = async () => {
  try {
    await User.createTable();
    console.log(' Base de données initialisée avec succès');
  } catch (error) {
    console.error(' Erreur initialisation base de données:', error);
  }
};

app.listen(PORT, async () => {
  console.log(` Serveur démarré sur http://localhost:${PORT}`);
  await initDB();
});