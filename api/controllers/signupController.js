// controllers/signupController.js
import { prisma } from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import { body, validationResult } from "express-validator";

const validateSignup = [
    body("username").trim().toLowerCase().notEmpty().withMessage("Username is required"),
	body("password").isLength({ min: 5 }).withMessage("Password must be at least 5 characters"),
	body("passwordConfirmation").custom((value, { req }) => {
		if (value !== req.body.password) {
		    throw new Error("Passwords do not match");
		}
		return true;
	}),
]

export const signupPost = [
    validateSignup,
    async (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() })
        }

        try {
            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            const user = await prisma.user.create({
                data: { username: req.body.username, password: hashedPassword },
                select: { id: true, username: true },
            })
            return res.status(201).json({ user });
        } catch (err) {
            if (err.code === "P2002") {
                return res.status(400).json({
                    errors: [{ msg: "That username is already taken" }]
                })
            }
            return next(err);
        }
    }
]