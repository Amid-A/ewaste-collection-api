const db = require('../config/db');

// GET /agents
exports.getAllAgents = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM agents ORDER BY id ASC');
    res.status(200).json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// POST /agents
exports.createAgent = async (req, res) => {
  const { name, email, phone, assigned_zone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      error: 'Please provide name, email, and phone',
    });
  }

  try {
    const query = `
      INSERT INTO agents (name, email, phone, assigned_zone)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [name, email, phone, assigned_zone || null];
    const { rows } = await db.query(query, values);

    res.status(201).json({ success: true, data: rows[0] });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ success: false, error: 'Email already exists' });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};