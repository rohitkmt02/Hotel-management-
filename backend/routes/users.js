const express = require('express');
const { getUsers, createUser, updateUser, deleteUser } = require('../controllers/usersController');
const auth = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminOnly');

const router = express.Router();

// List all users (admin only)
router.get('/', auth, adminOnly, getUsers);
// Create user (admin only)
router.post('/', auth, adminOnly, createUser);
// Update user (admin only)
router.put('/:id', auth, adminOnly, updateUser);
// Delete user (admin only)
router.delete('/:id', auth, adminOnly, deleteUser);

module.exports = router;
