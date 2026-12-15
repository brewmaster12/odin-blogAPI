// app.js

// imports
import "dotenv/config";
import express from "express";
import { login, logout } from "./controllers/loginController.js";

const app = express();

// middleware
app.use(express.json()); // parse JSON request bodies

// routes
app.get("/", (req, res) => {
    res.json({ message: "Blog API is running" })
})
app.post("/log-in", login);
app.post("/log-out", logout);
app.use("/sign-up", signupRouter);
app.use("/post", postRouter);

// port listener
const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`Blog API - listening on port ${PORT}`)
})