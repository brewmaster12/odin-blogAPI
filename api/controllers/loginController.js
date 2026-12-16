// controllers/loginController.js
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";

export const login = async (req, res) => {
  const username = req.body.username.toLowerCase();
  const { password } = req.body;

  const user = await prisma.user.findUnique({ where: { username } })
  const match = user && (await bcrypt.compare(password, user.password))
  if (!match) {
    return res.status(401).json({ error: "Incorrect username or password" })
  }

  // jsonwebtoken
  const token = jwt.sign(
    { id: user.id, role: user.role }, // payload
    process.env.JWT_SECRET,           // secretOrPrivateKey
    { expiresIn: "7d" }               // [options, callback]
  )
  res.json({ token })
}