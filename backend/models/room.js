module.exports = (sequelize, DataTypes) => {
  const Room = sequelize.define('Room', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    room_number: { type: DataTypes.STRING, allowNull: false },
    property_id: { type: DataTypes.INTEGER, allowNull: false }, // Link to Property
    room_type: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    image_url: { type: DataTypes.STRING, allowNull: true },
    status: { type: DataTypes.ENUM('Available', 'Booked', 'Maintenance'), defaultValue: 'Available' }
  }, {
    tableName: 'rooms',
    timestamps: false
  });

  return Room;
};
