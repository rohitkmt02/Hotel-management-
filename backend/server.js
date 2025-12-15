require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;
const { sequelize } = require('./models');

const session = require('express-session');
const SequelizeStore = require('connect-session-sequelize')(session.Store);

const authRoutes = require('./routes/auth');
const roomsRoutes = require('./routes/rooms');
const bookingsRoutes = require('./routes/bookings');
const usersRoutes = require('./routes/users');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
app.use(bodyParser());

// Session store
const sessionStore = new SequelizeStore({ db: sequelize });
app.use(session({
  secret: process.env.SESSION_SECRET || 'supersecret',
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true, maxAge: 1000 * 60 * 60 * 8 } // 8 hours
}));
sessionStore.sync();

app.get('/', (req, res) => res.json({ message: 'Hotel Management Backend' }));

app.use('/auth', authRoutes);
app.use('/rooms', roomsRoutes);
app.use('/bookings', bookingsRoutes);
app.use('/users', usersRoutes);
app.use('/properties', require('./routes/properties'));

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    console.log('Attempting to authenticate DB...');
    await sequelize.authenticate();
    console.log('DB connected');
    await sequelize.sync({ alter: true });
    console.log('DB synced');
    // Server restarted after DB reset

    const http = require('http');
    const server = http.createServer(app);
    const socketService = require('./services/socket');
    socketService.init(server);

    require('./services/pricingEngine').init();
    require('./services/analytics').init();

    server.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server');
    if (err && err.parent) {
      console.error('Sequelize parent error:', err.parent);
    }
    console.error('Full error:', err);
    process.exit(1);
  }
}

start();
