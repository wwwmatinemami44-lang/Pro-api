const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();


const productRoutes = require("./routes/productRoutes");
const logger = require("./middleware/logger");


const app = express();

// Middleware for reading JSON data
app.use(express.json());

app.use(logger);

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Pro API is running"
    });
});

// Connect to db
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected succesfully");

        app.listen(3000, () => {
            console.log("Server running on http://localhost:3000");
        });
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error.message);
    });