const pool = require('../config/db');

const getDestinations = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT d.*, 
        json_agg(json_build_object('type', o.type, 'prix', o.prix)) as offres
       FROM destinations d
       LEFT JOIN offres o ON o.destination_id = d.id
       WHERE d.actif = true
       GROUP BY d.id
       ORDER BY d.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const getDestination = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `SELECT d.*, 
        json_agg(json_build_object('type', o.type, 'prix', o.prix)) as offres
       FROM destinations d
       LEFT JOIN offres o ON o.destination_id = d.id
       WHERE d.id = $1 AND d.actif = true
       GROUP BY d.id`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Destination introuvable' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = { getDestinations, getDestination };