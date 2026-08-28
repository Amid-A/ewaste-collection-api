const db = require('../config/db');

// GET /devices
exports.getAllDevices = async (req, res) => {
  try {
    const query = `
      SELECT d.*, a.name AS agent_name, a.email AS agent_email
      FROM devices d
      LEFT JOIN agents a ON d.agent_id = a.id
      ORDER BY d.id ASC;
    `;
    const { rows } = await db.query(query);
    res.status(200).json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// GET /devices/:id
exports.getDeviceById = async (req, res) => {
  const { id } = req.params;
  try {
    const query = `
      SELECT d.*, a.name AS agent_name, a.phone AS agent_phone
      FROM devices d
      LEFT JOIN agents a ON d.agent_id = a.id
      WHERE d.id = $1;
    `;
    const { rows } = await db.query(query, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Device not found' });
    }

    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// POST /devices
exports.createDevice = async (req, res) => {
  const { type, brand, condition, status, agent_id } = req.body;

  if (!type || !brand || !condition) {
    return res.status(400).json({
      success: false,
      error: 'Type, brand, and condition are required fields',
    });
  }

  try {
    const query = `
      INSERT INTO devices (type, brand, condition, status, agent_id)
      VALUES ($1, $2, $3, COALESCE($4, 'registered'::device_status), $5)
      RETURNING *;
    `;
    const values = [type, brand, condition, status || null, agent_id || null];
    const { rows } = await db.query(query, values);

    res.status(201).json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// PUT /devices/:id
exports.updateDevice = async (req, res) => {
  const { id } = req.params;
  const { type, brand, status, condition, agent_id } = req.body;

  try {
    // Dynamic Query Construction for Partial Updates
    const fields = [];
    const values = [];
    let queryIndex = 1;

    if (type) { fields.push(`type = $${queryIndex++}`); values.push(type); }
    if (brand) { fields.push(`brand = $${queryIndex++}`); values.push(brand); }
    if (status) { fields.push(`status = $${queryIndex++}`); values.push(status); }
    if (condition) { fields.push(`condition = $${queryIndex++}`); values.push(condition); }
    if (agent_id !== undefined) { fields.push(`agent_id = $${queryIndex++}`); values.push(agent_id); }

    if (fields.length === 0) {
      return res.status(400).json({ success: false, error: 'No fields provided for update' });
    }

    values.push(id);
    const query = `
      UPDATE devices 
      SET ${fields.join(', ')} 
      WHERE id = $${queryIndex} 
      RETURNING *;
    `;

    const { rows } = await db.query(query, values);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Device not found' });
    }

    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// DELETE /devices/:id
exports.deleteDevice = async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await db.query('DELETE FROM devices WHERE id = $1 RETURNING *;', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Device not found' });
    }

    res.status(200).json({ success: true, message: 'Device deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};