const jwt = require("jsonwebtoken");

// It is vital that this SECRET matches the one in your middleware
const SECRET = process.env.JWT_SECRET || "supersecretkey"; 

const createToken = (payload) => {
  return jwt.sign(payload, SECRET, {
    expiresIn: "7d", // Increased to 7 days for better user experience
  });
};

module.exports = { createToken };