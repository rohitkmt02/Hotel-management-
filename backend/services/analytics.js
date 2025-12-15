const cron = require('node-cron');
const { Booking, sequelize } = require('../models');
const { Op } = require('sequelize');

// Run every night at midnight
exports.init = () => {
    cron.schedule('0 0 * * *', async () => {
        console.log('Running Analytics Aggregation...');
        try {
            // Mock aggregation: Calculate total revenue for yesterday
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const dateStr = yesterday.toISOString().split('T')[0];

            const revenue = await Booking.sum('id', { // Mocking revenue as count for now, should be price
                where: {
                    status: 'Paid',
                    created_at: {
                        [Op.gte]: yesterday
                    }
                }
            });

            // In a real app, we would store this in a KPI_Summary table
            console.log(`Total Revenue for ${dateStr}: ${revenue}`);

        } catch (error) {
            console.error('Analytics Aggregation failed:', error);
        }
    });
};
