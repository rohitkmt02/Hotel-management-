const { Room } = require('../models');

async function getRooms(req, res) {
  try {
    const rooms = await Room.findAll();
    return res.json(rooms);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function createRoom(req, res) {
  try {
    const { room_number, room_type, price, status, property_id } = req.body;
    if (!room_number || !room_type || !price || !property_id) return res.status(400).json({ message: 'Missing fields' });
    const existing = await Room.findOne({ where: { room_number, property_id } }); // Check unique per property? Or globally? Room number usually unique per property.
    if (existing) return res.status(400).json({ message: 'Room number exists in this property' });
    const room = await Room.create({ room_number, room_type, price, status: status || 'Available', property_id });
    return res.status(201).json(room);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function updateRoom(req, res) {
  try {
    const { id } = req.params;
    const room = await Room.findByPk(id);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    await room.update(req.body);
    return res.json(room);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function deleteRoom(req, res) {
  try {
    const { id } = req.params;
    const room = await Room.findByPk(id);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    await room.destroy();
    return res.json({ message: 'Room deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { getRooms, createRoom, updateRoom, deleteRoom };
