const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { register, login, logout, me } = require('../controllers/authController');

router.post('/register',
  body('email').isEmail(),
  body('password').isLength({ min: 4 }),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    return register(req, res);
  }
);

router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    return login(req, res);
  }
);

router.post('/logout', (req, res) => logout(req, res));

router.get('/me', (req, res) => me(req, res));

module.exports = router;
