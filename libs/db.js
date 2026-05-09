import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'admin123', // sesuaikan password mysql kamu
  database: 'db_inventaris',
});

export default pool;