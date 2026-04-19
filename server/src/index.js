const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const destinationsRoutes = require('./routes/destinations');
const demandesRoutes = require('./routes/demandes');
const adminRoutes = require('./routes/admin');
const membresRoutes = require('./routes/membres');

const app = express();

app.use(cors({
  origin: [process.env.CLIENT_URL, process.env.ADMIN_URL],
  credentials: true,
}));

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/destinations', destinationsRoutes);
app.use('/api/demandes', demandesRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/membres', membresRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Elite Voyage CI API running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});