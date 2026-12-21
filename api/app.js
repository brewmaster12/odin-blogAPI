// app.js

// imports
import "dotenv/config";
import express from "express";
import passport from "passport";
import "./config/passport.js"
import cors from "cors";
import signupRouter from "./routes/signupRouter.js";
import { login } from "./controllers/loginController.js";
import postRouter from "./routes/postRouter.js"
const app = express();


// middleware
app.use(cors());
app.use(express.json()); // parse JSON request bodies
app.use(passport.initialize());

// routes
app.get("/", (req, res) => {
    res.json({ message: "Blog API is running" })
})
app.post("/log-in", login);
app.use("/sign-up", signupRouter);
app.use("/posts", postRouter);

// error handler goes last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

// port listener
const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`Blog API - listening on port ${PORT}`)
})