const db = require('../config/db');

// GET /collections
exports.getAllCollections = async (req, res) => {
  try {
    const query = `
      SELECT 
        c.id AS collection_id,
        c.pickup_address,
        c.notes,
        c.collected_at,
        d.id AS device_id,
        d.type AS device_type,
        d.brand AS device_brand,
        a.id AS agent_id,
        a.name AS agent_name
      FROM collections c
      JOIN devices d ON c.device_id = d.id
      JOIN agents a ON c.agent_id = a.id
      ORDER BY c.collected_at DESC;
    `;
    const { rows } = await db.query(query);
    res.status(200).json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// POST /collections
exports.createCollection = async (req, res) => {
  const { device_id, agent_id, pickup_address, notes } = req.body;

  if (!device_id || !agent_id || !pickup_address) {
    return res.status(400).json({
      success: false,
      error: 'device_id, agent_id, and pickup_address are required',
    });
  }

  try {
    // 1. Insert collection event
    const insertQuery = `
      INSERT INTO collections (device_id, agent_id, pickup_address, notes)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const { rows } = await db.query(insertQuery, [
      device_id,
      agent_id,
      pickup_address,
      notes || null,
    ]);

    // 2. Automatically update device status to 'collected' and assign the agent
    await db.query(
      `UPDATE devices SET status = 'collected', agent_id = $1 WHERE id = $2`,
      [agent_id, device_id]
    );

    res.status(201).json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};