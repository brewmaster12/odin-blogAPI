// middleware/auth.js
import passport from "passport";

export const authenticate = passport.authenticate("jwt", { session: false });

export const requireAuthor = (req, res, next) => {
  if (req.user.role !== "AUTHOR") {
    return res.status(403).json({ error: "Authors only" });
  }
  next();
};