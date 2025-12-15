const { Booking, Room, RoomTypeInventory, sequelize } = require('../models');
const { Op } = require('sequelize');

async function createBooking(req, res) {
  const t = await sequelize.transaction();
  try {
    const { room_id, check_in, check_out } = req.body;
    const user_id = req.user.id;
    if (!room_id || !check_in || !check_out) {
      await t.rollback();
      return res.status(400).json({ message: 'Missing fields' });
    }

    if (new Date(check_in) >= new Date(check_out)) {
      await t.rollback();
      return res.status(400).json({ message: 'Check-out must be after check-in' });
    }

    const room = await Room.findByPk(room_id);
    if (!room) {
      await t.rollback();
      return res.status(404).json({ message: 'Room not found' });
    }

    const start = new Date(check_in);
    const end = new Date(check_out);
    const dates = [];
    for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
      dates.push(new Date(d).toISOString().split('T')[0]);
    }

    // Check and update inventory for each date
    for (const date of dates) {
      let inventory = await RoomTypeInventory.findOne({
        where: { property_id: room.property_id, room_type: room.room_type, date },
        lock: t.LOCK.UPDATE,
        transaction: t
      });

      if (!inventory) {
        // Lazy init: assume 1 if not exists (for demo purposes)
        inventory = await RoomTypeInventory.create({
          property_id: room.property_id,
          room_type: room.room_type,
          date,
          total_inventory: 1,
          booked_count: 0
        }, { transaction: t });
      }

      if (inventory.total_inventory - inventory.booked_count <= 0) {
        await t.rollback();
        return res.status(400).json({ message: `No availability for ${date}` });
      }

      inventory.booked_count += 1;
      await inventory.save({ transaction: t });
    }

    const booking = await Booking.create({
      user_id,
      room_id,
      check_in,
      check_out,
      status: 'Pending'
    }, { transaction: t });

    await t.commit();
    return res.status(201).json(booking);
  } catch (err) {
    await t.rollback();
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function confirmPayment(req, res) {
  try {
    const { id } = req.params;
    const booking = await Booking.findByPk(id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (booking.status !== 'Pending') {
      return res.status(400).json({ message: 'Booking not pending' });
    }

    booking.status = 'Paid';
    await booking.save();

    // Mock sending email
    console.log(`[Mock Email] Payment confirmed for Booking ${id}`);

    return res.json({ message: 'Payment confirmed', booking });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function listBookings(req, res) {
  try {
    if (req.user.role === 'admin') {
      const list = await Booking.findAll({ order: [['created_at', 'DESC']] });
      return res.json(list);
    }
    const list = await Booking.findAll({ where: { user_id: req.user.id } });
    return res.json(list);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function cancelBooking(req, res) {
  const t = await sequelize.transaction();
  try {
    const { id } = req.params;
    const booking = await Booking.findByPk(id, { transaction: t });
    if (!booking) {
      await t.rollback();
      return res.status(404).json({ message: 'Booking not found' });
    }
    if (req.user.role !== 'admin' && booking.user_id !== req.user.id) {
      await t.rollback();
      return res.status(403).json({ message: 'Forbidden' });
    }

    // Restore inventory
    const room = await Room.findByPk(booking.room_id, { transaction: t });
    if (room) {
      const start = new Date(booking.check_in);
      const end = new Date(booking.check_out);
      for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
        const date = new Date(d).toISOString().split('T')[0];
        const inventory = await RoomTypeInventory.findOne({
          where: { property_id: room.property_id, room_type: room.room_type, date },
          lock: t.LOCK.UPDATE,
          transaction: t
        });
        if (inventory && inventory.booked_count > 0) {
          inventory.booked_count -= 1;
          await inventory.save({ transaction: t });
        }
      }
    }

    booking.status = 'Cancelled';
    await booking.save({ transaction: t });
    await t.commit();
    return res.json({ message: 'Booking cancelled', booking });
  } catch (err) {
    await t.rollback();
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function approveBooking(req, res) {
  // Deprecated or can be used for manual approval if needed
  // For now, just return success
  return res.json({ message: 'Use payment flow instead' });
}

module.exports = { createBooking, listBookings, cancelBooking, approveBooking, confirmPayment };
