import express, { type Request, type Response } from "express";
import { register, login, logout, getMe, googleCallback } from "../controllers/users.controller";
import { verifyUser } from "../middlewares/auth.middleware";
import passport from "passport";
import { googleOAuthEnabled } from "../config/passport";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

router.get("/auth/providers", (_req, res) => {
  res.json({ google: googleOAuthEnabled });
});

if (googleOAuthEnabled) {
  router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
  router.get(
    "/google/callback",
    passport.authenticate("google", {
      session: false,
      failureRedirect: `${process.env['FRONTEND_URL'] || "http://localhost:3000"}/login?error=auth_failed`,
    }),
    googleCallback
  );
} else {
  const googleOAuthDisabled = (_req: Request, res: Response) =>
    res.status(503).json({ error: "Google sign-in is not configured" });

  router.get("/google", googleOAuthDisabled);
  router.get("/google/callback", googleOAuthDisabled);
}

// Protected routes
router.post("/logout", verifyUser, logout);
router.get("/me", verifyUser, getMe);

export default router;
