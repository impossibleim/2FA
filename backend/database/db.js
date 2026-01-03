const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",         
  database: "auth2fa",  
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10
});

// Use .promise() so you can use 'await db.query'
const db = pool.promise();

module.exports = db;