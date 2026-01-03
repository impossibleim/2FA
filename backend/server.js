
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const passport = require("passport");

const app = express();

/* ================= CORS ================= */
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  })
);

/* ================= BODY PARSERS ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= PASSPORT ================= */
app.use(passport.initialize());
require("./config/passport");

/* ================= ROUTES ================= */
app.use("/api/auth", require("./routes/auth"));
app.use("/api/oauth", require("./routes/oauth"));

/* ================= DB CHECK ================= */
const db = require("./config/db");
db.query("SELECT 1")
  .then(() => console.log("✅ Database Connected"))
  .catch((err) => console.error("❌ Database Error:", err.message));

/* ================= HEALTH CHECK ================= */
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

/* ================= SERVER ================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
