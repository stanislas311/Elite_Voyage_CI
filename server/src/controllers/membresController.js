const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendResetEmail, sendWelcomeEmail } = require('../services/mailer');
require('dotenv').config();

const register = async (req, res) => {
  const { nom, email, telephone, password } = req.body;
  try {
    const exists = await pool.query('SELECT id FROM membres WHERE email = $1', [email]);
    if (exists.rows.length > 0) return res.status(400).json({ code: 'EMAIL_EXISTS' });
    const password_hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO membres (nom, email, telephone, password_hash) VALUES ($1, $2, $3, $4) RETURNING id, nom, email, telephone`,
      [nom, email, telephone, password_hash]
    );
    const membre = result.rows[0];
    const token = jwt.sign({ id: membre.id, email: membre.email }, process.env.JWT_SECRET, { expiresIn: '30d' });
    await sendWelcomeEmail(email, nom);
    res.status(201).json({ token, membre });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query('SELECT * FROM membres WHERE email = $1', [email]);
    const membre = result.rows[0];
    if (!membre) return res.status(401).json({ code: 'INVALID_CREDENTIALS' });
    const valid = await bcrypt.compare(password, membre.password_hash);
    if (!valid) return res.status(401).json({ code: 'INVALID_CREDENTIALS' });
    const token = jwt.sign({ id: membre.id, email: membre.email }, process.env.JWT_SECRET, { expiresIn: '30d' });
    res.json({ token, membre: { id: membre.id, nom: membre.nom, email: membre.email, telephone: membre.telephone } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const result = await pool.query('SELECT * FROM membres WHERE email = $1', [email]);
    if (result.rows.length === 0) return res.status(404).json({ code: 'EMAIL_NOT_FOUND' });
    const membre = result.rows[0];
    const resetToken = jwt.sign({ id: membre.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    await sendResetEmail(email, membre.nom, resetToken);
    res.json({ code: 'SUCCESS' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
};

const resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const password_hash = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE membres SET password_hash=$1 WHERE id=$2', [password_hash, decoded.id]);
    res.json({ code: 'SUCCESS' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'TOKEN_INVALID' });
  }
};

const updateProfile = async (req, res) => {
  const { nom, email, telephone } = req.body;
  const id = req.membre.id;
  try {
    const result = await pool.query(
      `UPDATE membres SET nom=$1, email=$2, telephone=$3 WHERE id=$4 RETURNING id, nom, email, telephone`,
      [nom, email, telephone, id]
    );
    res.json({ membre: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const id = req.membre.id;
  try {
    const result = await pool.query('SELECT * FROM membres WHERE id = $1', [id]);
    const membre = result.rows[0];
    const valid = await bcrypt.compare(currentPassword, membre.password_hash);
    if (!valid) return res.status(401).json({ code: 'INVALID_CREDENTIALS' });
    const password_hash = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE membres SET password_hash=$1 WHERE id=$2', [password_hash, id]);
    res.json({ code: 'SUCCESS' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
};

module.exports = { register, login, forgotPassword, resetPassword, updateProfile, changePassword };