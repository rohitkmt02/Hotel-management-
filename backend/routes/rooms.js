const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminOnly');
const { getRooms, createRoom, updateRoom, deleteRoom } = require('../controllers/roomsController');

router.get('/', getRooms); // public

router.post('/', auth, adminOnly,
  body('room_number').notEmpty(),
  body('room_type').notEmpty(),
  body('price').isFloat({ gt: 0 }),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    return createRoom(req, res);
  }
);

router.put('/:id', auth, adminOnly, updateRoom);
router.delete('/:id', auth, adminOnly, deleteRoom);

module.exports = router;
