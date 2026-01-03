const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",         // Ensure this matches your XAMPP/WAMP password
  database: "auth2fa",  // Must match the DB name in phpMyAdmin
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test the connection immediately on startup
pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
  } else {
    console.log("✅ Connected to MySQL database: auth2fa");
    connection.release();
  }
});

// Export the promise-based version for async/await support
const db = pool.promise();
module.exports = db;