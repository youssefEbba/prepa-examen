const express = require('express');
const cors = require('cors');
const path = require('path');

require('./db.cjs');

const authRoutes = require('./routes/auth.cjs');
const profileRoutes = require('./routes/profiles.cjs');
const examRoutes = require('./routes/exams.cjs');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/exams', examRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Serveur démarré sur http://0.0.0.0:${PORT}`);
});
