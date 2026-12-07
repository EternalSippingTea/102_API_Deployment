const db = require('../models');

async function connectDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log('Database connected successfully');

        await db.sequelize.sync({ alter: true });
        console.log('Database synchronized');
    } catch (err) {
        console.error('Database connection failed:', err.message);
        // Rethrow instead of process.exit so the caller can respond with 500
        // and retry on the next request (process.exit kills the serverless function).
        throw err;
    }
}

module.exports = connectDatabase;
