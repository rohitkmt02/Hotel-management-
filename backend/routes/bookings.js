const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminOnly');
const { createBooking, listBookings, cancelBooking, approveBooking, confirmPayment } = require('../controllers/bookingsController');

router.post('/', auth,
  body('room_id').isInt(),
  body('check_in').isISO8601(),
  body('check_out').isISO8601(),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    return createBooking(req, res);
  }
);

router.get('/', auth, listBookings);
router.put('/:id/cancel', auth, cancelBooking);
router.put('/:id/approve', auth, adminOnly, approveBooking);
router.post('/:id/pay', auth, confirmPayment);

module.exports = router;
