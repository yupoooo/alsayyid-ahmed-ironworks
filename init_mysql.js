// init_mysql.js - create MySQL database and orders table
// Usage: set environment variables MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE
// Example (PowerShell):
// $env:MYSQL_HOST='localhost'; $env:MYSQL_USER='root'; $env:MYSQL_PASSWORD='pass'; $env:MYSQL_DATABASE='ironworks'; node init_mysql.js

const mysql = require('mysql2/promise');

const host = process.env.MYSQL_HOST || 'localhost';
const user = process.env.MYSQL_USER || 'root';
const password = process.env.MYSQL_PASSWORD || '';
const database = process.env.MYSQL_DATABASE || 'ironworks';
const port = process.env.MYSQL_PORT ? parseInt(process.env.MYSQL_PORT) : 3306;

(async () => {
  try {
    const conn = await mysql.createConnection({ host, user, password, port });
    console.log(`Connected to MySQL ${host}:${port} as ${user}`);

    // create database if not exists
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci`);
    console.log(`Database '${database}' is ready`);

    await conn.changeUser({ database });

    // create orders table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(100),
        email VARCHAR(255),
        details TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('Table `orders` is ready');

    await conn.end();
    console.log('Done');
  } catch (err) {
    console.error('MySQL init error:', err.message);
    process.exit(1);
  }
})();
