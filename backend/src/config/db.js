const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'facebook_clone',
});

// Tester la connexion
pool.connect((err, client, release) => {
  if (err) {
    console.error(' Erreur de connexion à PostgreSQL:', err.stack);
  } else {
    console.log('Connecté à PostgreSQL');
    release();
  }
});

module.exports = pool;