exports.signup = async (req, res) => {
  res.status(200).json({ message: "Signup OTP sent" });
};

exports.verifySignupOTP = async (req, res) => {
  res.status(200).json({ message: "Signup verified" });
};

exports.login = async (req, res) => {
  res.status(200).json({ message: "Login OTP sent" });
};

exports.verifyLoginOtp = async (req, res) => {
  res.status(200).json({ token: "dummy-jwt-token" });
};

exports.resendOTP = async (req, res) => {
  res.status(200).json({ message: "OTP resent" });
};

exports.sendResetOtp = async (req, res) => {
  res.status(200).json({ message: "Reset OTP sent" });
};

exports.verifyResetOtp = async (req, res) => {
  res.status(200).json({ message: "Reset OTP verified" });
};

exports.resetPassword = async (req, res) => {
  res.status(200).json({ message: "Password reset success" });
};

exports.getDashboard = async (req, res) => {
  res.status(200).json({
    user: { contact: "test-user" },
  });
};
