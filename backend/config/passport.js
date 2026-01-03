const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

if (!process.env.GOOGLE_CLIENT_ID) {
  console.error("❌ GOOGLE_CLIENT_ID missing in .env");
  process.exit(1); // 🔥 stop server instead of crashing later
}

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback",
    },
    (accessToken, refreshToken, profile, done) => {
      done(null, {
        id: profile.id,
        email: profile.emails?.[0]?.value,
      });
    }
  )
);
