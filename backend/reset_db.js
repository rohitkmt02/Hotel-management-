const { sequelize } = require('./models');

async function reset() {
    try {
        console.log('Resetting database...');

        // Disable FK checks to allow dropping tables in any order
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');

        // Force sync (drops and recreates tables)
        await sequelize.sync({ force: true });

        // Re-enable FK checks
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');

        console.log('Database reset successful.');
        process.exit(0);
    } catch (err) {
        console.error('Failed to reset database:', err);
        process.exit(1);
    }
}

reset();
