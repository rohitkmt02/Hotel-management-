module.exports = (sequelize, DataTypes) => {
  const Property = sequelize.define('Property', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    host_id: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    address: { type: DataTypes.STRING },
    location: { type: DataTypes.GEOMETRY('POINT'), allowNull: false }, // MySQL Spatial Type
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  }, {
    tableName: 'properties',
    timestamps: false
  });

  return Property;
};
