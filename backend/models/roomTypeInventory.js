module.exports = (sequelize, DataTypes) => {
    const RoomTypeInventory = sequelize.define('RoomTypeInventory', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        property_id: { type: DataTypes.INTEGER, allowNull: false },
        room_type: { type: DataTypes.STRING, allowNull: false },
        date: { type: DataTypes.DATEONLY, allowNull: false },
        total_inventory: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
        booked_count: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
        version: { type: DataTypes.INTEGER, defaultValue: 0 } // For optimistic locking
    }, {
        tableName: 'room_type_inventory',
        timestamps: false,
        indexes: [
            {
                unique: true,
                fields: ['property_id', 'room_type', 'date']
            }
        ]
    });

    return RoomTypeInventory;
};
