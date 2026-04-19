const express = require('express');
const router = express.Router();
const { createDemande } = require('../controllers/demandesController');

router.post('/', createDemande);

module.exports = router;