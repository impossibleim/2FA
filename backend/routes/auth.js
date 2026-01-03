const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

/* ===== AUTH ROUTES ===== */
router.post("/register", authController.signup);
router.post("/login", authController.login);

router.post("/verify-signup-otp", authController.verifySignupOTP);
router.post("/verify-login-otp", authController.verifyLoginOtp);

router.post("/resend-otp", authController.resendOTP);

/* ===== PASSWORD RESET ===== */
router.post("/forgot-password", authController.sendResetOtp);
router.post("/verify-reset-otp", authController.verifyResetOtp);
router.post("/reset-password", authController.resetPassword);

/* ===== PROTECTED DASHBOARD ===== */
router.get("/dashboard", authController.getDashboard);

module.exports = router;
