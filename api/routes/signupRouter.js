// routes/signupRouter.js
import { Router } from "express";
import { signupForm, signupPost } from "../controllers/signupController.js";
const signupRouter = Router()

signupRouter.get("/", signupForm)
signupRouter.post("/", signupPost)

export default signupRouter;