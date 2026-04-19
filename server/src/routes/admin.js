const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getAllDestinations,
  createDestination,
  updateDestination,
  deleteDestination,
  getAllDemandes,
  updateStatutDemande,
  getAllMembres,
} = require('../controllers/adminController');
const upload = require('../middleware/upload');

// Upload image
router.post('/upload', auth, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Aucun fichier reçu' });
  res.json({ url: `http://localhost:5000/uploads/${req.file.filename}` });
});

// Destinations
router.get('/destinations', auth, getAllDestinations);
router.post('/destinations', auth, createDestination);
router.put('/destinations/:id', auth, updateDestination);
router.delete('/destinations/:id', auth, deleteDestination);

// Demandes
router.get('/demandes', auth, getAllDemandes);
router.put('/demandes/:id/statut', auth, updateStatutDemande);

// Membres
router.get('/membres', auth, getAllMembres);

module.exports = router;