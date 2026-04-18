const { Sequelize } = require('sequelize');
require('dotenv').config();

// Initialize Sequelize with MySQL connection
const sequelize = new Sequelize(
  process.env.DB_NAME || 'ecommerce_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: process.env.DB_DIALECT || 'mysql',
    logging: false, // Set to console.log to see SQL queries
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Test the connection
sequelize.authenticate()
  .then(() => {
    console.log('✅ MySQL Database Connected Successfully');
  })
  .catch((error) => {
    console.error('❌ MySQL Database Connection Error:', error.message);
  });

// Sync all models with database (creates tables if they don't exist)
sequelize.sync({ alter: false })
  .then(() => {
    console.log('✅ Database tables synchronized');
  })
  .catch((error) => {
    console.error('❌ Database sync error:', error.message);
  });

module.exports = sequelize;
