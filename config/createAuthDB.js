const mysql = require('mysql2/promise');
require('dotenv').config();

const createDatabaseIfNotExists = async () => {
  const connectionConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 3306,
    // Do not specify database here, as it might not exist yet
  };

  let connection;

  try {
    connection = await mysql.createConnection(connectionConfig);

    const [rows] = await connection.query(
      `SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = ?`,
      [process.env.DB_NAME]
    );

    if (rows.length === 0) {
      await connection.query(`CREATE DATABASE \`${process.env.DB_NAME}\``);
      console.log(`Database '${process.env.DB_NAME}' created`);
    } else {
      console.log(`Database '${process.env.DB_NAME}' already exists`);
    }
  } catch (err) {
    console.error('Error checking/creating database:', err);
  } finally {
    if (connection) await connection.end();
  }
};

module.exports = createDatabaseIfNotExists;
