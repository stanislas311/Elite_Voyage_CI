const pool = require('../config/db');

const createDemande = async (req, res) => {
  const {
    destination_id,
    type_offre,
    nom,
    email,
    telephone,
    date_depart,
    date_retour,
    nb_personnes,
    type_passagers,
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO demandes 
        (destination_id, type_offre, nom, email, telephone, date_depart, date_retour, nb_personnes, type_passagers)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [destination_id, type_offre, nom, email, telephone, date_depart, date_retour, nb_personnes, type_passagers]
    );

    const demande = result.rows[0];

    const destResult = await pool.query(
      'SELECT nom FROM destinations WHERE id = $1',
      [destination_id]
    );
    const destination = destResult.rows[0]?.nom || 'Inconnue';

    const whatsappMessage = encodeURIComponent(
      `Nouvelle demande Elite Voyage CI\n\n` +
      `Nom: ${nom}\n` +
      `Email: ${email}\n` +
      `Telephone: ${telephone}\n` +
      `Destination: ${destination}\n` +
      `Offre: ${type_offre}\n` +
      `Depart: ${date_depart}\n` +
      `Retour: ${date_retour || 'Non precise'}\n` +
      `Personnes: ${nb_personnes}\n` +
      `Type passagers: ${type_passagers || 'Non precise'}`
    );

    res.status(201).json({
      demande,
      whatsappUrl: `https://wa.me/2250718320443?text=${whatsappMessage}`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = { createDemande };