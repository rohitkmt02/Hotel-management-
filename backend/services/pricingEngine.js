const cron = require('node-cron');
const { Room, RoomTypeInventory, sequelize } = require('../models');
const { Op } = require('sequelize');

const socketService = require('./socket');

// Run every 30 minutes
exports.init = () => {
    cron.schedule('*/30 * * * *', async () => {
        console.log('Running Dynamic Pricing Engine...');
        try {
            // 1. Fetch all room types and their inventory for next 30 days
            const today = new Date().toISOString().split('T')[0];
            const future = new Date();
            future.setDate(future.getDate() + 30);
            const endDate = future.toISOString().split('T')[0];

            const inventories = await RoomTypeInventory.findAll({
                where: {
                    date: { [Op.between]: [today, endDate] }
                }
            });

            // 2. Analyze occupancy
            for (const inv of inventories) {
                const occupancyRate = inv.booked_count / inv.total_inventory;

                // 3. Adjust price (Mock logic: if occupancy > 70%, increase price by 10%)
                if (occupancyRate > 0.7) {
                    // Find rooms of this type and property
                    const rooms = await Room.findAll({
                        where: {
                            property_id: inv.property_id,
                            room_type: inv.room_type
                        }
                    });

                    for (const room of rooms) {
                        const newPrice = parseFloat(room.price) * 1.10;
                        room.price = newPrice.toFixed(2);
                        await room.save();

                        // Notify clients via Socket.IO
                        try {
                            const io = socketService.getIO();
                            io.to(`room_${room.property_id}`).emit('price_update', {
                                roomId: room.id,
                                newPrice: room.price
                            });
                        } catch (e) {
                            console.log("Socket not ready or error emitting", e.message);
                        }
                    }
                }
            }
            console.log('Dynamic Pricing Engine finished.');
        } catch (error) {
            console.error('Dynamic Pricing Engine failed:', error);
        }
    });
};
