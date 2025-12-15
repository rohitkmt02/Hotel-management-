const { Sequelize } = require('sequelize');
require('dotenv').config();



console.log('DB Config:', {
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT
});

const sequelize = new Sequelize(
  process.env.DB_NAME || 'hotel_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'admin123',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: console.log // Enable SQL query logging for debugging
  }
);

module.exports = sequelize;
