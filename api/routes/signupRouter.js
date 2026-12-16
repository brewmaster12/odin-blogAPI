// routes/signupRouter.js
import { Router } from "express";
import { signupPost } from "../controllers/signupController.js";
const signupRouter = Router()

signupRouter.post("/", signupPost)

export default signupRouter;