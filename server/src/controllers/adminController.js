const pool = require('../config/db');

// Destinations
const getAllDestinations = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT d.*, 
        json_agg(json_build_object('type', o.type, 'prix', o.prix)) as offres
       FROM destinations d
       LEFT JOIN offres o ON o.destination_id = d.id
       GROUP BY d.id
       ORDER BY d.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const createDestination = async (req, res) => {
  const { nom, image_url, description, description_en, prix_autonome, prix_accompagnement, images } = req.body;
  try {
    const dest = await pool.query(
      `INSERT INTO destinations (nom, image_url, description, description_en, images) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [nom, image_url, description, description_en, JSON.stringify(images || [])]
    );
    const destination_id = dest.rows[0].id;

    await pool.query(
      `INSERT INTO offres (destination_id, type, prix) VALUES ($1, 'autonome', $2)`,
      [destination_id, prix_autonome]
    );
    await pool.query(
      `INSERT INTO offres (destination_id, type, prix) VALUES ($1, 'accompagnement', $2)`,
      [destination_id, prix_accompagnement]
    );

    res.status(201).json(dest.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const updateDestination = async (req, res) => {
  const { id } = req.params;
  const { nom, image_url, description, description_en, actif, prix_autonome, prix_accompagnement, images } = req.body;
  try {
    await pool.query(
      `UPDATE destinations SET nom=$1, image_url=$2, description=$3, description_en=$4, actif=$5, images=$6 WHERE id=$7`,
      [nom, image_url, description, description_en, actif, JSON.stringify(images || []), id]
    );

    if (prix_autonome) {
      await pool.query(
        `UPDATE offres SET prix=$1 WHERE destination_id=$2 AND type='autonome'`,
        [prix_autonome, id]
      );
    }
    if (prix_accompagnement) {
      await pool.query(
        `UPDATE offres SET prix=$1 WHERE destination_id=$2 AND type='accompagnement'`,
        [prix_accompagnement, id]
      );
    }

    res.json({ message: 'Destination mise a jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const deleteDestination = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM destinations WHERE id = $1', [id]);
    res.json({ message: 'Destination supprimee' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Demandes
const getAllDemandes = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT dem.*, dest.nom as destination_nom 
       FROM demandes dem
       LEFT JOIN destinations dest ON dest.id = dem.destination_id
       ORDER BY dem.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const updateStatutDemande = async (req, res) => {
  const { id } = req.params;
  const { statut } = req.body;
  try {
    await pool.query('UPDATE demandes SET statut=$1 WHERE id=$2', [statut, id]);
    res.json({ message: 'Statut mis a jour' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Membres
const getAllMembres = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, nom, email, telephone, created_at FROM membres ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = {
  getAllDestinations,
  createDestination,
  updateDestination,
  deleteDestination,
  getAllDemandes,
  updateStatutDemande,
  getAllMembres,
};