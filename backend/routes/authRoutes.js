// ─── authRoutes.js ────────────────────────────────────────────────────────────
const express = require('express');
const router = express.Router();
const {
  register, login, logout, refresh, forgotPassword, resetPassword,
  googleCallback, verifyEmail, resendVerification,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { passport, isGoogleOAuthConfigured } = require('../config/passport');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', protect, logout);
router.post('/refresh', refresh);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);
router.post('/verify-email/:token', verifyEmail);
router.post('/resend-verification', protect, resendVerification);

// Google OAuth — only mounted when GOOGLE_CLIENT_ID/SECRET/CALLBACK_URL are
// configured, so the app runs fine without them (returns 503 instead of
// crashing at startup or 404ing silently).
router.get('/google', (req, res, next) => {
  if (!isGoogleOAuthConfigured) {
    return res.status(503).json({ success: false, message: 'Google sign-in is not configured' });
  }
  passport.authenticate('google', { scope: ['profile', 'email'], session: false })(req, res, next);
});

router.get('/google/callback', (req, res, next) => {
  if (!isGoogleOAuthConfigured) {
    return res.status(503).json({ success: false, message: 'Google sign-in is not configured' });
  }
  passport.authenticate('google', { session: false, failureRedirect: '/login' })(req, res, next);
}, googleCallback);

module.exports = router;
