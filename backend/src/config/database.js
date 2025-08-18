// db.js
import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    logging: false, // set to console.log to debug SQL queries
  }
);

export async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('Connected to MySQL database with Sequelize');
  } catch (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }
}
