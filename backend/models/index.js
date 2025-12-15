const Sequelize = require('sequelize');
const sequelize = require('../config/db');

const User = require('./user')(sequelize, Sequelize.DataTypes);
const Room = require('./room')(sequelize, Sequelize.DataTypes);
const Booking = require('./booking')(sequelize, Sequelize.DataTypes);
const Property = require('./property')(sequelize, Sequelize.DataTypes);
const RoomTypeInventory = require('./roomTypeInventory')(sequelize, Sequelize.DataTypes);
const Review = require('./review')(sequelize, Sequelize.DataTypes);

// Associations
User.hasMany(Booking, { foreignKey: 'user_id' });
Booking.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Property, { foreignKey: 'host_id' });
Property.belongsTo(User, { foreignKey: 'host_id', as: 'host' });

Property.hasMany(Room, { foreignKey: 'property_id' });
Room.belongsTo(Property, { foreignKey: 'property_id' });

Property.hasMany(RoomTypeInventory, { foreignKey: 'property_id' });
RoomTypeInventory.belongsTo(Property, { foreignKey: 'property_id' });

Property.hasMany(Review, { foreignKey: 'property_id' });
Review.belongsTo(Property, { foreignKey: 'property_id' });

User.hasMany(Review, { foreignKey: 'user_id' });
Review.belongsTo(User, { foreignKey: 'user_id' });

Room.hasMany(Booking, { foreignKey: 'room_id' });
Booking.belongsTo(Room, { foreignKey: 'room_id' });

module.exports = { sequelize, Sequelize, User, Room, Booking, Property, RoomTypeInventory, Review };
