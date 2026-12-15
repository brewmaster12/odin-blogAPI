// app.js

// imports
import "dotenv/config";
import express from "express";

const app = express();

// middleware
app.use(express.json()); // parse JSON request bodies

// routes
app.get("/", (req, res) => {
    res.json({ message: "Blog API is running" })
})

// port listener
const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`Blog API - listening on port ${PORT}`)
})