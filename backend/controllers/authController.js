const { User } = require('../models');
const bcrypt = require('bcrypt');
require('dotenv').config();

async function register(req, res) {
  try {
    console.log('Register request body:', req.body);
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      console.log('Missing fields:', { name, email, password });
      return res.status(400).json({ message: 'Missing fields' });
    }
    let existing;
    try {
      existing = await User.findOne({ where: { email } });
    } catch (dbErr) {
      console.error('DB error on findOne (users table may not exist):', dbErr);
      return res.status(500).json({ message: 'Database error: users table missing or DB error' });
    }
    if (existing) {
      console.log('Email already in use:', email);
      return res.status(400).json({ message: 'Email already in use' });
    }
    let hash;
    try {
      hash = await bcrypt.hash(password, 10);
    } catch (hashErr) {
      console.error('Error hashing password:', hashErr);
      return res.status(500).json({ message: 'Password hashing error' });
    }
    let user;
    try {
      user = await User.create({ name, email, password: hash, role: role || 'customer' });
      console.log('User created in DB:', { id: user.id, name: user.name, email: user.email, role: user.role });
    } catch (createErr) {
      console.error('DB error on create (users table may not exist or constraint failed):', createErr);
      return res.status(500).json({ message: 'Database error: could not create user' });
    }
    req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    console.log('User registered successfully:', req.session.user);
    return res.status(201).json({ user: req.session.user });
  } catch (err) {
    console.error('Registration error (outer catch):', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

    // Set session user
    req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    return res.json({ user: req.session.user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function logout(req, res) {
  try {
    req.session.destroy(err => {
      if (err) return res.status(500).json({ message: 'Logout failed' });
      res.clearCookie('connect.sid');
      return res.json({ message: 'Logged out' });
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function me(req, res) {
  try {
    if (req.session && req.session.user) return res.json({ user: req.session.user });
    return res.status(200).json({ user: null });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { register, login, logout, me };

